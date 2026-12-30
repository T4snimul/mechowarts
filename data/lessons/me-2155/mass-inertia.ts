import { circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { span, surface, tidy, toward } from "./parts-statics";

/** A rod with two weights that turns around an upright axis. */
const rotor = (x: number, out: number, words: string, part: string) => [
  line(x, 90, x, 300, { part, dashed: true }),
  path(`M${x - 122} 204h244v12h-244z`, { part }),
  path(`M${x - out - 20} 186h40v48h-40z`, { part, tone: "action" }),
  path(`M${x + out - 20} 186h40v48h-40z`, { part, tone: "action" }),
  path(
    `M${x - 30} 116A30 10 0 0 0 ${x + 30} 116M${x + 17} 114L${x + 30} 116L${x + 24} 128`,
    { part },
  ),
  text(x, 336, words, { part }),
];
const spin = [
  ...rotor(170, 42, "small I", "near"),
  ...rotor(500, 100, "big I", "far"),
  span(500, 262, 600, 262, "r", { part: "far" }),
];

/** A flywheel, and an arm that gets thinner towards its end. */
const uses = [
  circle(170, 180, 118, [], { part: "wheel" }),
  circle(170, 180, 88, [], { part: "wheel" }),
  circle(170, 180, 20, [], { part: "wheel" }),
  path("M190 180H258M150 180H82M170 160V92M170 200V268", { part: "wheel" }),
  text(170, 338, "heavy rim", { part: "wheel" }),
  circle(420, 180, 44, [], { part: "arm" }),
  circle(420, 180, 10, [], { part: "arm" }),
  path("M462 166L600 174V186L462 194", { part: "arm" }),
  path("M600 180h12M632 164h-20v32h20", { part: "arm" }),
  text(500, 338, "light end", { part: "arm" }),
];

const [ringX, ringY] = toward(270, 210, 50, 78);
const [edgeX, edgeY] = toward(270, 210, 200, 150);
/** A disc from the front, with a thin ring in it. */
const disc = [
  circle(270, 210, 150, []),
  circle(270, 210, 70, [], { part: "ring", tone: "action" }),
  circle(270, 210, 86, [], { part: "ring", tone: "action" }),
  text(386, 210, "dr", { part: "ring", tone: "action" }),
  dot(270, 210),
  line(270, 210, ringX, ringY, { part: "r" }),
  text(280, 166, "r", { part: "r" }),
  line(270, 210, edgeX, edgeY, { part: "a" }),
  text(146, 224, "a", { part: "a" }),
  text(446, 100, "mass m", { at: "start" }),
];

/** A thin rod that turns around its left end. */
const rod = [
  line(120, 90, 120, 300, { dashed: true, part: "axis" }),
  text(120, 66, "axis", { part: "axis" }),
  path("M120 203H580V217H120z"),
  path("M420 203h14v14h-14z", { part: "piece", tone: "action" }),
  text(427, 172, "dm", { part: "piece", tone: "action" }),
  span(120, 262, 427, 262, "x", { part: "x" }),
  span(120, 330, 580, 330, "L", { part: "sizes" }),
];

/** A long cylinder with an axis across it, at its left end. */
const cylinder = [
  line(130, 48, 130, 248, { dashed: true, part: "axis" }),
  text(130, 24, "axis", { part: "axis" }),
  path(
    "M130 75H560M130 225H560M130 75A22 75 0 0 0 130 225A22 75 0 0 0 130 75M560 75A22 75 0 0 1 560 225",
  ),
  path(
    "M372 75A22 75 0 0 1 372 225A22 75 0 0 1 372 75M390 75A22 75 0 0 1 390 225M372 75H390M372 225H390",
    { part: "slice", tone: "action" },
  ),
  text(381, 44, "dm", { part: "slice", tone: "action" }),
  span(130, 268, 381, 268, "x", { part: "x" }),
  span(130, 336, 560, 336, "L", { part: "sizes" }),
  span(610, 150, 610, 75, "a", { part: "sizes" }),
];

/** A rod with a disc at its lower end, on a pin. 340 units for a metre. */
const pendulum = [
  surface(320, 50, 200, 50),
  path("M253 50V264H267V50", { part: "rod" }),
  circle(260, 60, 5, [], { part: "rod" }),
  circle(260, 298, 34, [], { part: "disc" }),
  dot(260, 298, { part: "disc" }),
  text(290, 160, "rod, 3 kg", { part: "rod", at: "start" }),
  text(208, 316, "disc, 2 kg", { part: "disc", at: "end" }),
  text(208, 352, "a = 0.1 m", { part: "disc", at: "end" }),
  span(200, 264, 200, 60, "0.6 m", { part: "rod", other: true }),
  span(480, 298, 480, 60, "0.7 m", { part: "disc" }),
  line(306, 298, 470, 298, { part: "disc", dashed: true, tone: "soft" }),
];

/** The cylinder of the paper question, with the axis in its middle. */
const middle = [
  line(345, 48, 345, 258, { dashed: true }),
  text(345, 24, "axis"),
  path(
    "M130 75H560M130 225H560M130 75A22 75 0 0 0 130 225A22 75 0 0 0 130 75M560 75A22 75 0 0 1 560 225",
  ),
  span(130, 300, 345, 300, "L/2"),
  span(345, 300, 560, 300, "L/2"),
  span(610, 150, 610, 75, "a"),
];

const lesson: Lesson = {
  id: "mass-inertia",
  course: "ME 2155",
  title: "Moment of inertia of a mass",
  topics: ["Moments of inertia of areas and masses"],
  asked:
    "In three finals and no class test. In 2015 a cylinder by integration, for 6 marks. In 2023 the definition, the factors and the meaning in rotation, for 5 marks. In 2020 the meaning as part of a question for 6 marks.",
  recap: "write",
  stages: {
    spin: {
      label:
        "Two rods that turn around an upright axis in their middle, each with two equal weights. On the left the weights are near the axis, on the right they are far out at the distance r.",
      draw: spin,
    },
    compare: {
      head: ["", "Straight", "Turning"],
      rows: [
        ["Resists", "Mass $m$", "$I$"],
        ["Law", "$F = ma$", "$M = I\\alpha$"],
        ["Energy", "$\\tfrac12 mv^2$", "$\\tfrac12 I\\omega^2$"],
      ],
    },
    factors: {
      points: [
        "The mass of the body",
        "The distance of the mass from the axis",
        "The shape, so how the mass is spread",
        "The axis: where it is, and its direction",
      ],
    },
    uses: {
      label:
        "On the left a flywheel with a heavy rim and four thin spokes. On the right a robot arm that gets thinner towards its end.",
      draw: uses,
    },
    disc: {
      label:
        "A disc with the radius a and the mass m, from the front. A thin ring in it has the radius r and the width dr.",
      draw: disc,
    },
    rod: {
      label:
        "A thin rod of the length L. The axis goes through its left end. A small piece dm is at the distance x.",
      draw: rod,
    },
    cylinder: {
      label:
        "A long cylinder with the radius a and the length L. The axis goes across it at its left end. A thin disc dm is cut out at the distance x.",
      draw: cylinder,
    },
    shapes: {
      head: ["Body", "Axis", "$I$"],
      rows: [
        ["Rod", "Across, middle", "$\\tfrac{1}{12}mL^2$"],
        ["Rod", "Across, end", "$\\tfrac13 mL^2$"],
        ["Disc, cylinder", "Its own axis", "$\\tfrac12 ma^2$"],
        ["Thin disc", "A diameter", "$\\tfrac14 ma^2$"],
        ["Ball", "Through its centre", "$\\tfrac25 ma^2$"],
      ],
    },
    pendulum: {
      label:
        "A rod of 0.6 metres and 3 kilograms hangs from a pin. A disc of 2 kilograms with a radius of 0.1 metres is fixed to its lower end. The centre of the disc is 0.7 metres below the pin.",
      draw: pendulum,
    },
    write: {
      steps: [
        "Definition: $I = \\int r^2\\,dm$, in kg·m²",
        "Meaning: $M = I\\alpha$. It resists a change of rotation",
        "Factors: mass, distance, shape, axis",
        "Integration: thin rings or discs, with $dm$ from $m$",
        "$I = \\bar I + md^2$, $k = \\sqrt{I/m}$",
      ],
    },
  },
  scenes: [
    {
      id: "spin",
      title: "Hard to spin",
      lines: [
        {
          say: "A heavy trolley is hard to start and hard to stop. Its mass resists. When a body turns, the place of the mass matters too.",
          cue: "spin:near,far",
        },
        {
          say: "Both rods carry the same weights. With the weights far out, the rod is much harder to spin up, and also to stop.",
          cue: "spin:far",
        },
        {
          say: "So each bit of mass counts with its distance from the axis, squared. The sum is the moment of inertia of the body.",
          cue: "spin:far",
          formula: "I = \\int r^2\\,dm",
        },
        {
          say: "It does for rotation what mass does for straight motion. With the same torque, a bigger I means a smaller angular acceleration.",
          cue: "compare:3",
          formula: "M = I\\alpha",
        },
      ],
      stop: {
        question:
          "You move both weights three times as far from the axis. What happens to their moment of inertia?",
        choices: [
          "It stays, because the mass is the same",
          "It is 3 times as big",
          "It is 6 times as big",
          "It is 9 times as big",
        ],
        answer: 3,
        because: "The distance is squared, and three squared is nine.",
      },
    },
    {
      id: "factors",
      title: "What it depends on",
      lines: [
        {
          say: "Four things decide how big it is. The distance counts most, because it is squared. So the same body has another value for another axis.",
          cue: "factors:4",
        },
        {
          say: "Engineers use this in both ways. A flywheel has a heavy rim, so it keeps its speed when the load changes.",
          cue: "uses:wheel",
        },
        {
          say: "A robot arm is light at its end. So a small motor can start it and stop it fast.",
          cue: "uses:arm",
        },
      ],
    },
    {
      id: "integrate",
      title: "By integration",
      lines: [
        {
          say: "A disc turns about its own axis. Cut it into thin rings, because all of a ring has the same distance r. Its mass follows from its share of the area.",
          cue: "disc:ring,r",
          formula: "dm = m\\,\\dfrac{2\\pi r\\,dr}{\\pi a^2}",
        },
        {
          say: "The integral gives half of m a squared. A long cylinder has the same, because each of its slices is such a disc.",
          cue: "disc:a,ring",
          formula: "I = \\int_0^a r^2\\,dm = \\tfrac12 ma^2",
        },
        {
          say: "For a thin rod about its end, each piece is at the distance x.",
          cue: "rod:piece,x,axis",
          formula: "I = \\int_0^L x^2\\,\\dfrac{m}{L}\\,dx = \\tfrac13 mL^2",
        },
        {
          say: "Now the hard one: a thick cylinder with an axis across it. Cut it into thin discs. Each disc has its own part, and one for its distance.",
          cue: "cylinder:slice,x,axis",
          formula: "dI = \\tfrac14 a^2\\,dm + x^2\\,dm",
        },
        {
          say: "Integrate along the length. With the axis at one end, we get this.",
          cue: "cylinder:sizes,axis,slice",
          formula: "I = m\\left(\\dfrac{a^2}{4} + \\dfrac{L^2}{3}\\right)",
        },
      ],
      stop: {
        question:
          "A disc and a thin ring have the same mass and the same radius. Both turn about their own axis. Which one is harder to spin up?",
        choices: [
          "The disc, because it has more material",
          "The ring, because all its mass is far out",
          "Both the same, because m and a are the same",
          "The disc, because its mass is near the axis",
        ],
        answer: 1,
        because:
          "In the ring all the mass is at the distance a, so $I = ma^2$. The disc has only half of that.",
      },
    },
    {
      id: "axis",
      title: "Bodies made of parts",
      lines: [
        {
          say: "Know these five. For a parallel axis, add the mass times the distance squared, just as we did with areas.",
          cue: "shapes:5",
          formula: "I = \\bar I + md^2",
        },
        {
          say: "This pendulum swings around a pin. The rod turns about its end, so take one third.",
          cue: "pendulum:rod",
          formula: "I_1 = \\tfrac13(3)(0.6)^2 = 0.36",
        },
        {
          say: "The disc has its own part, and one for the way to the pin. The second part is much bigger.",
          cue: "pendulum:disc",
          formula: "I_2 = \\tfrac12(2)(0.1)^2 + 2(0.7)^2 = 0.99",
        },
        {
          say: "Add both. The radius of gyration is the root again, now with the whole mass of five kilograms.",
          cue: "pendulum:rod,disc",
          formula:
            "I = 1.35\\ \\text{kg}\\cdot\\text{m}^2, \\quad k = 0.52\\ \\text{m}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it with the integral, and give the unit.",
          cue: "write:1",
        },
        {
          say: "For its meaning, compare it with mass, and write the law of rotation. A flywheel is a good example.",
          cue: "write:2",
        },
        {
          say: "Then list the four factors.",
          cue: "write:3",
        },
        {
          say: "For an integration, draw one thin ring or disc, and write its mass and its distance.",
          cue: "write:4",
        },
        {
          say: "For a body made of parts, move each part to the common axis, and add.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([2, 3, 5]);
    const r = rand.of([0.2, 0.3, 0.5]);
    const wheel = rand.of([10, 20, 40]);
    const a = rand.of([0.2, 0.3]);
    const bar = rand.of([2, 6]);
    const long = rand.of([0.8, 1.2]);
    const quarter = long / 4;
    const about = (bar * long ** 2) / 12 + bar * quarter ** 2;
    const ball = rand.of([4, 5]);
    const away = rand.of([0.5, 0.6]);
    const small = 0.1;
    const more = rand.of([2, 4]);
    const mass = rand.of([10, 25]);
    const k = rand.of([0.2, 0.3, 0.4]);
    return [
      number(
        `Two small weights of ${m} kg each sit on a light rod, ${r} m on either side of the axis. What is their moment of inertia?`,
        2 * m * r * r,
        "kg·m²",
        `$I = \\sum mr^2 = 2 \\times ${m} \\times ${r}^2 = ${tidy(2 * m * r * r, 3)}$ kg·m².`,
      ),
      number(
        `A solid disc has a mass of ${wheel} kg and a radius of ${a} m. What is its moment of inertia about its own axis?`,
        0.5 * wheel * a * a,
        "kg·m²",
        `$I = \\tfrac12 ma^2 = \\tfrac12(${wheel})(${a})^2 = ${tidy(0.5 * wheel * a * a, 3)}$ kg·m².`,
      ),
      choice(
        rand,
        `Two wheels get the same torque. Wheel B has ${more} times the moment of inertia of wheel A. What is the angular acceleration of B?`,
        more === 2
          ? [
              "Half of that of A",
              "Twice that of A",
              "A quarter of that of A",
              "The same as that of A",
            ]
          : [
              "A quarter of that of A",
              "Four times that of A",
              "Half of that of A",
              "The same as that of A",
            ],
        "$\\alpha = M/I$. With the same torque, the acceleration falls as much as I grows.",
      ),
      number(
        `A thin rod has a mass of ${bar} kg and a length of ${long} m. It turns about an axis across it, ${tidy(quarter, 2)} m from its middle. Find its moment of inertia.`,
        about,
        "kg·m²",
        `$I = \\tfrac{1}{12}mL^2 + md^2 = ${tidy((bar * long ** 2) / 12, 3)} + ${tidy(bar * quarter ** 2, 3)} = ${tidy(about, 3)}$ kg·m².`,
      ),
      sort(
        rand,
        "Two wheels look alike, but one is changed. Is it now easier or harder to start?",
        {
          Harder: [
            "Some mass is moved from the hub to the rim",
            "It is made of steel instead of aluminium",
          ],
          Easier: [
            "Holes are drilled near the rim",
            "It gets a smaller radius, with the same mass",
          ],
        },
        "More mass far from the axis makes I bigger, so the wheel is harder to start and to stop.",
      ),
      number(
        `A ball of ${ball} kg with a radius of ${small} m is fixed to a light arm. Its centre is ${away} m from the axis. Find its moment of inertia about this axis.`,
        0.4 * ball * small * small + ball * away * away,
        "kg·m²",
        `$I = \\tfrac25 ma^2 + md^2 = ${tidy(0.4 * ball * small * small, 3)} + ${tidy(ball * away * away, 3)} = ${tidy(0.4 * ball * small * small + ball * away * away, 3)}$ kg·m².`,
        0.5,
      ),
      number(
        `A rotor of ${mass} kg has a radius of gyration of ${k} m. What is its moment of inertia?`,
        mass * k * k,
        "kg·m²",
        `$I = mk^2 = ${mass}(${k})^2 = ${tidy(mass * k * k, 3)}$ kg·m².`,
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([6, 12]);
      const a = 0.1;
      const long = rand.of([0.6, 0.8]);
      const mid = m * (a ** 2 / 4 + long ** 2 / 12);
      const end = mid + m * (long / 2) ** 2;
      return {
        ask: `A solid cylinder with the mass m, the radius a and the length L turns about an axis across its middle, as shown. (i) Derive its moment of inertia by integration. (ii) Find it for m = ${m} kg, a = ${a} m and L = ${long} m, and also about a parallel axis at its end.`,
        guide: [
          [
            1,
            "Sketch with a thin disc at the distance x from the axis: $dm = \\dfrac{m}{L}\\,dx$",
          ],
          [
            1.5,
            "Disc about its diameter, moved by x: $dI = \\tfrac14 a^2\\,dm + x^2\\,dm$",
          ],
          [
            1.5,
            "$I = \\dfrac{m}{L}\\int_{-L/2}^{L/2}\\left(\\tfrac14 a^2 + x^2\\right)dx = m\\left(\\dfrac{a^2}{4} + \\dfrac{L^2}{12}\\right)$",
          ],
          [1, `In the middle: $I = ${tidy(mid, 3)}$ kg·m²`],
          [
            1,
            `At the end: $I + m(L/2)^2 = ${tidy(mid, 3)} + ${tidy(m * (long / 2) ** 2, 3)} = ${tidy(end, 3)}$ kg·m²`,
          ],
        ],
        figure: {
          label:
            "A long cylinder with the radius a and the length L. The axis goes across it through its middle.",
          draw: middle,
        },
      };
    },
    () => ({
      ask: "What is the mass moment of inertia of a body, and what does it depend on? Say what it means for a machine that turns, with the examples of a flywheel and a robot arm.",
      guide: [
        [
          1,
          "$I = \\int r^2\\,dm$, in kg·m²: each bit of mass times its distance from the axis, squared",
        ],
        [
          1.5,
          "It depends on the mass, on how far the mass is from the axis (squared), on the shape, and on the place and direction of the axis",
        ],
        [
          1,
          "It resists a change of the angular velocity, as mass does in straight motion: $M = I\\alpha$ and $T = \\tfrac12 I\\omega^2$",
        ],
        [
          1.5,
          "Flywheel: a large I, so it stores energy and keeps the speed steady. Robot arm: a small I, so it starts and stops fast with a small motor",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "1f5cd703-95f5-4f4e-8abd-ea2a21d83811",
      "5e6db687-1dc1-4ca2-9067-0bc11a0a89c4",
      "2c79d3c2-5375-4c1f-a156-7f0185f29feb",
    ],
  },
};
export default lesson;
