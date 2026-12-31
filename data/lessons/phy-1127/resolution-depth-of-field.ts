import {
  box,
  circle,
  dot,
  graph,
  line,
  path,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  airy,
  FIRST_DARK,
  imageAt,
  lens,
  ray,
  rise,
  tidy,
  type Point,
} from "./parts-phy1127-c";

/** The light of two points beside each other, as far apart as `gap`. */
const pair = (left: number, gap: number, part: string, name: string): Draw => {
  const frame: Graph = {
    at: [left, 80, 190, 220],
    x: [-8, 8],
    y: [0, 1.8],
  };
  return [
    graph({
      ...frame,
      curves: [
        { f: (x) => airy(x - gap / 2), part, tone: "soft", dashed: true },
        { f: (x) => airy(x + gap / 2), part, tone: "soft", dashed: true },
        {
          f: (x) => airy(x - gap / 2) + airy(x + gap / 2),
          part,
          tone: "action",
        },
      ],
      // The axes say nothing here.
    }).slice(-1),
    line(left, 300, left + 190, 300, { part }),
    text(left + 95, 340, name, { part }),
  ];
};

/** Two points on the axis, and a sensor that is right for the first. */
const [glass, focal, sharpAt, nearAt] = [330, 100, 250, 180];
const sensor = glass + imageAt(sharpAt, focal);
const behind = glass + imageAt(nearAt, focal);
/** Half of the blurred spot of the near point, for an opening. */
const blur = (open: number) =>
  (open * (behind - sensor)) / imageAt(nearAt, focal);
const cones = (open: number): Draw => {
  const cone = (from: number, to: number) =>
    [-open, open].map((edge): Point[] => [
      [glass - from, 200],
      [glass, 200 + edge],
      [to, 200],
    ]);
  const past = (edge: number): Point => [
    sensor,
    200 + (edge * (behind - sensor)) / (behind - glass),
  ];
  return [
    lens(glass, 200, 120, { part: "lens" }),
    path(
      `M${glass} 60V${200 - open}M${glass - 12} ${200 - open}h24M${glass} 340V${200 + open}M${glass - 12} ${200 + open}h24`,
      { part: "opening" },
    ),
    cone(sharpAt, sensor).map((points) =>
      ray(points, { part: "a", tone: "action" }),
    ),
    [-open, open].map((edge) =>
      ray([[glass - nearAt, 200], [glass, 200 + edge], past(edge)], {
        part: "b",
      }),
    ),
    dot(glass - sharpAt, 200, { part: "a", tone: "action" }),
    dot(glass - nearAt, 200, { part: "b" }),
    text(56, 200, "A", { part: "a", tone: "action" }),
    text(150, 142, "B", { part: "b" }),
    line(sensor, 90, sensor, 310, { part: "sensor" }),
    text(sensor, 344, "sensor", { part: "sensor" }),
    path(`M${sensor - 4} ${200 - blur(open)}h8v${2 * blur(open)}h-8z`, {
      part: "blur",
      fill: true,
    }),
    text(sensor + 20, 200, "blur", { part: "blur", at: "start" }),
  ];
};

/** A person as a line figure, 90 units high. */
const person = (x: number, name: string, soft: boolean): Draw => {
  const look = {
    part: soft ? "others" : "middle",
    ...(soft
      ? { tone: "soft" as const, dashed: true }
      : { tone: "action" as const }),
  };
  return [
    circle(x, 172, 16, [], look),
    path(
      `M${x} 188V240M${x - 24} 212H${x + 24}M${x} 240L${x - 18} 290M${x} 240L${x + 18} 290`,
      look,
    ),
    text(x, 324, name, { part: look.part }),
  ];
};
const metres = (d: number) => 70 + 130 * d;

const lesson: Lesson = {
  id: "resolution-depth-of-field",
  course: "Phy 1127",
  title: "Resolution and depth of field",
  topics: ["Image Resolution", "Depth of Field View"],
  asked:
    "The bank has no question of this course. From the syllabus, expect Rayleigh's criterion with a short calculation, and what depth of field depends on, for 2 to 5 marks.",
  recap: "write",
  stages: {
    spot: {
      label:
        "The brightness in the image of one single point. A high peak in the middle, zero at 1.22 lambda over D on both sides, and very small rings outside.",
      draw: [
        graph({
          at: [60, 60, 560, 270],
          x: [-9, 9],
          y: [0, 1.1],
          curves: [{ f: airy, part: "curve", tone: "action" }],
          xMarks: [
            [-FIRST_DARK, "−1.22 λ/D"],
            [FIRST_DARK, "1.22 λ/D"],
          ],
        }),
        text(356, 38, "light", { at: "start" }),
        text(600, 362, "angle", { at: "end", small: true }),
        text(556, 296, "ring", { part: "ring" }),
      ],
    },
    pairs: {
      label:
        "The light of two points, three times. Far apart there are two peaks. In the middle, the peak of one lies on the first dark place of the other, and a small dip is left. Closer together there is only one hump.",
      draw: [
        pair(20, 7.5, "clear", "two points"),
        pair(245, FIRST_DARK, "just", "just"),
        pair(470, 2.2, "one", "one blob"),
      ],
    },
    angle: {
      label:
        "Two far points send light through the middle of a lens of width D. The two rays make the angle theta, and end at two places on the screen.",
      draw: [
        dot(40, 120, { part: "points", tone: "action" }),
        dot(40, 280, { part: "points", tone: "action" }),
        lens(360, 200, 95, { part: "lens" }),
        ray(
          [
            [40, 120],
            [360, 200],
            [580, 255],
          ],
          { part: "rays", tone: "action" },
        ),
        ray(
          [
            [40, 280],
            [360, 200],
            [580, 145],
          ],
          { part: "rays", tone: "action" },
        ),
        line(580, 80, 580, 320, { part: "screen" }),
        text(580, 352, "screen", { part: "screen" }),
        path("M260 175A103 103 0 0 0 260 225", { part: "theta" }),
        text(232, 200, "θ", { part: "theta" }),
        rise(412, 105, 295, "", { part: "opening" }),
        text(432, 118, "D", { part: "opening", at: "start" }),
        path(
          `M582 ${145 - 34}` +
            Array.from({ length: 41 }, (_, i) => {
              const b = -34 + i * 1.7;
              return `L${582 + 46 * airy((b / 34) * 5.5)} ${145 + b}`;
            }).join("") +
            `M582 ${255 - 34}` +
            Array.from({ length: 41 }, (_, i) => {
              const b = -34 + i * 1.7;
              return `L${582 + 46 * airy((b / 34) * 5.5)} ${255 + b}`;
            }).join(""),
          { part: "screen" },
        ),
      ],
    },
    pixels: {
      label:
        "Two rows of seven pixels. In the first row two bright pixels have a dark one between them, so two points can be seen. In the second they are neighbours and look like one.",
      draw: [
        [110, 270].map((y, row) =>
          Array.from({ length: 7 }, (_, i) => {
            const part = row ? "one" : "two";
            const lit = i === 2 || i === (row ? 3 : 4);
            return [
              box(40 + i * 60, y, 60, 60, [], { part }),
              lit
                ? path(`M${48 + i * 60} ${y + 8}h44v44h-44z`, {
                    part,
                    tone: "action",
                    fill: true,
                  })
                : [],
            ];
          }),
        ),
        text(490, 140, "two", { part: "two", at: "start" }),
        text(490, 300, "one", { part: "one", at: "start" }),
      ],
    },
    wide: {
      label:
        "A lens with a wide opening. The light of point A meets exactly on the sensor. Point B is nearer, so its light would meet behind the sensor, and it leaves a blurred spot there.",
      draw: cones(85),
    },
    narrow: {
      label:
        "The same with a small opening. The cone of light from B is thin, so its spot on the sensor is much smaller.",
      draw: cones(28),
    },
    zone: {
      label:
        "A camera and three people at one, two and four metres. The camera is focused on two metres. Only between 1.7 and 2.5 metres is everything sharp.",
      draw: [
        box(14, 196, 40, 34, [], { part: "camera" }),
        path("M54 204h14v18h-14z", { part: "camera" }),
        line(34, 230, 34, 290, { part: "camera" }),
        line(10, 290, 670, 290),
        person(metres(1), "1 m", true),
        person(metres(2), "2 m", false),
        person(metres(4), "4 m", true),
        path(
          `M${metres(1.68)} 120V290M${metres(2.46)} 120V290M${metres(1.68)} 120H${metres(2.46)}`,
          { part: "zone", tone: "action" },
        ),
        text(metres(2.07), 92, "sharp", { part: "zone", tone: "action" }),
      ],
    },
    table: {
      head: ["When", "Sharp zone", "Also"],
      rows: [
        ["$N$ goes up", "deeper", "less light"],
        ["you step back", "deeper", "smaller image"],
        ["$f$ goes up", "thinner", "more zoom"],
        ["$N$ very high", "deeper", "diffraction blur"],
      ],
    },
    write: {
      steps: [
        "Diffraction makes every point a small disc",
        "Rayleigh: peak of one on the first dark ring of the other",
        "$\\theta_{min} \\approx \\dfrac{1.22\\lambda}{D}$, and $s = L\\,\\theta_{min}$",
        "Depth of field: the range of distances that looks sharp",
        "$\\approx \\dfrac{2Ncu^2}{f^2}$, with $N = \\dfrac{f}{D}$",
      ],
    },
  },
  scenes: [
    {
      id: "spot",
      title: "A point is never a point",
      lines: [
        {
          say: "Far away on a road at night, two headlamps look like one. Come closer, and they become two. Why?",
          cue: "pairs:clear,one",
        },
        {
          say: "Light is a wave. When it goes through a round opening, it spreads a little. This is diffraction.",
          cue: "spot:curve",
        },
        {
          say: "So even a perfect lens turns a point into a small bright disc with weak rings around it. The disc is wider when the opening is small.",
          cue: "spot:curve,ring",
        },
        {
          say: "The first dark ring lies at this angle from the middle. D is the width of the opening, lambda the wavelength.",
          text: "The first dark ring lies at this angle from the middle. $D$ is the width of the opening, $\\lambda$ the wavelength.",
          cue: "spot",
          formula: "\\theta \\approx \\dfrac{1.22\\,\\lambda}{D}",
        },
      ],
    },
    {
      id: "rayleigh",
      title: "When are they two?",
      lines: [
        {
          say: "Resolution means the smallest detail that can still be told apart. Two discs that lie on each other look like one.",
          cue: "pairs:one",
        },
        {
          say: "Rayleigh drew the line here: the peak of one disc lies on the first dark ring of the other. This is just resolved.",
          cue: "pairs:just",
        },
        {
          say: "So the smallest angle between two points is the same angle. A wide opening and a short wavelength show finer details.",
          cue: "angle:theta,opening,rays",
          formula: "\\theta_{min} \\approx \\dfrac{1.22\\,\\lambda}{D}",
        },
        {
          say: "Take a pupil of three millimetres. With green light, that gives about two ten thousandths of a radian.",
          cue: "angle:opening",
          formula:
            "\\dfrac{1.22 \\times 550\\text{ nm}}{3\\text{ mm}} \\approx 2.24 \\times 10^{-4}",
        },
        {
          say: "Two lamps are one point two metres apart. The best eye would see them as two from about five kilometres.",
          cue: "angle:points,theta",
          formula:
            "L = \\dfrac{1.2\\text{ m}}{2.24 \\times 10^{-4}} \\approx 5.4\\text{ km}",
        },
      ],
      stop: {
        question: "What makes the resolution of a telescope better?",
        choices: [
          "Red light instead of blue light",
          "A stronger eyepiece only",
          "A wider main lens or mirror",
          "A smaller opening in front",
        ],
        answer: 2,
        because:
          "$\\theta_{min} = 1.22\\lambda/D$ falls when $D$ grows. A stronger eyepiece makes the same blurred discs bigger, but shows no new detail.",
      },
    },
    {
      id: "pixels",
      title: "The sensor counts too",
      lines: [
        {
          say: "A digital camera cuts the image into pixels. Two bright points need at least one darker pixel between them.",
          cue: "pixels:two",
          formula: "",
        },
        {
          say: "When they fall on neighbours, they melt into one. So more pixels help, but only until the lens is the limit.",
          cue: "pixels:one",
        },
      ],
    },
    {
      id: "depth",
      title: "Depth of field",
      lines: [
        {
          say: "A lens is focused on one distance only. The light of point A meets exactly on the sensor.",
          cue: "wide:a,sensor,lens",
        },
        {
          say: "Point B is nearer. Its light would meet behind the sensor, so it leaves a blurred spot.",
          cue: "wide:b,blur",
        },
        {
          say: "A spot smaller than about three hundredths of a millimetre still looks like a point. We call this limit c.",
          text: "A spot smaller than about 0.03 mm still looks like a point. We call this limit $c$.",
          cue: "wide:blur,sensor",
        },
        {
          say: "So there is a whole range of distances that looks sharp. This is the depth of field.",
          cue: "zone:zone,middle",
        },
        {
          say: "Now make the opening smaller. The cones get thin, and the spot shrinks. The sharp range grows.",
          cue: "narrow:opening,blur,b",
          formula: "N = \\dfrac{f}{D}",
        },
        {
          say: "Photographers give the opening as f number N. A high N is a small opening. When the sharp range is short, this estimate works.",
          text: "Photographers give the opening as f-number $N$. A high $N$ is a small opening. When the sharp range is short, this estimate works.",
          cue: "narrow:opening",
          formula: "\\text{DOF} \\approx \\dfrac{2Nc\\,u^2}{f^2}",
        },
        {
          say: "A lens of fifty millimetres at f eight, focused on two metres, gives about three quarters of a metre.",
          text: "A lens of 50 mm at $N = 8$, focused on 2 m, gives about three quarters of a metre.",
          cue: "zone",
          formula:
            "\\dfrac{2 \\times 8 \\times 0.03 \\times 2000^2}{50^2} \\approx 770\\text{ mm}",
        },
      ],
      stop: {
        question:
          "You want a sharp face in front of a blurred wall. Which setting?",
        choices: [
          "A wide opening, close to the face",
          "A small opening, close to the face",
          "A wide opening, far from the face",
          "A small opening and a short lens",
        ],
        answer: 0,
        because:
          "You want little depth of field: a low $N$, a short distance $u$ and a long $f$. Then the wall is far outside of the sharp range.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say why there is a limit: diffraction turns each point into a disc. Draw the three pairs of curves.",
          cue: "write:2",
        },
        {
          say: "Then the angle, and for a distance L multiply it by L.",
          text: "Then the angle, and for a distance $L$ multiply it by $L$.",
          cue: "write:3",
        },
        {
          say: "Depth of field is the range that looks sharp. Say what makes it deeper.",
          cue: "write:5",
        },
        {
          say: "And one warning: a tiny opening gives more depth, but then diffraction blurs everything a little.",
          cue: "table:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wave = rand.of([500, 550, 600]);
    const wide = rand.of([2, 4, 5, 10]);
    const angle = (1.22 * wave) / wide;
    const far = rand.of([2, 5, 10]);
    const pupil = rand.of([3, 4, 5]);
    const seen = (1.22 * 550e-9 * far * 1000) / (pupil / 1000);
    const stop = rand.of([2.8, 4, 5.6, 8]);
    const metre = rand.of([1, 1.5, 2]);
    const depth = (2 * stop * 0.03 * (metre * 1000) ** 2) / 50 ** 2;
    const long = rand.of([50, 100, 200]);
    const number_ = rand.of([2, 4, 8]);
    return [
      number(
        `Light of ${wave} nm goes through a round opening of ${wide} mm. What is the smallest angle that it can resolve, in microradians?`,
        angle,
        "µrad",
        `$\\theta = \\dfrac{1.22 \\times ${wave}\\times 10^{-9}}{${wide}\\times 10^{-3}} = ${tidy(angle, 1)}\\times 10^{-6}$ rad.`,
      ),
      number(
        `A pupil is ${pupil} mm wide, and the light has 550 nm. How far apart must two lamps be at least, in m, to be seen as two from ${far} km?`,
        seen,
        "m",
        `$s = L\\,\\theta = ${far * 1000} \\times \\dfrac{1.22 \\times 550\\times 10^{-9}}{${pupil}\\times 10^{-3}} = ${tidy(seen)}$ m.`,
      ),
      number(
        `A lens of 50 mm is set to $N = ${stop}$ and focused on ${metre} m. Take $c = 0.03$ mm. Estimate the depth of field in mm.`,
        depth,
        "mm",
        `$\\dfrac{2Ncu^2}{f^2} = \\dfrac{2 \\times ${stop} \\times 0.03 \\times ${metre * 1000}^2}{50^2} = ${tidy(depth, 0)}$ mm.`,
      ),
      number(
        `A lens has a focal length of ${long} mm and is set to f/${number_}. How wide is its opening, in mm?`,
        long / number_,
        "mm",
        `$D = f/N = ${long}/${number_} = ${tidy(long / number_)}$ mm. The same $N$ is a wider hole in a longer lens.`,
      ),
      sort(
        rand,
        "What does it do to the depth of field?",
        {
          Deeper: ["f/16 instead of f/4", "Two steps back", "A shorter lens"],
          Thinner: ["A wider opening", "Closer to the subject"],
        },
        "$\\dfrac{2Ncu^2}{f^2}$: it grows with $N$ and with the distance, and falls with the focal length.",
      ),
      choice(
        rand,
        "Two stars are just resolved by Rayleigh's criterion. What does that mean?",
        [
          "The peak of one lies on the first dark ring of the other",
          "The first dark rings of both lie at the same place",
          "The two peaks have no overlap at all",
          "The two peaks lie exactly on each other",
        ],
        "There is still a small dip between the peaks, and the eye can just see two. Without any overlap they would be well resolved.",
      ),
      choice(
        rand,
        "A landscape is taken at f/4 and at f/22. The second photo is sharp from front to back, but a little soft everywhere. Why?",
        [
          "The tiny opening makes the diffraction discs bigger",
          "The tiny opening makes the depth of field too thin",
          "The tiny opening lets the lens focus on one point only",
          "The tiny opening makes the pixels of the sensor bigger",
        ],
        "$\\theta = 1.22\\lambda/D$: a small $D$ gives a big disc for every point.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mm = rand.of([25, 50, 100]);
      const km = rand.of([4, 6, 8]);
      const angle = (1.22 * 500e-9) / (mm / 1000);
      return {
        ask: `State Rayleigh's criterion and show it with a sketch. A small telescope has a lens of ${mm} mm. Which details can it just resolve from ${km} km in light of 500 nm?`,
        guide: [
          [
            1,
            "Each point becomes a disc with rings, because light is diffracted at the opening",
          ],
          [
            1,
            "Two points are just resolved when the peak of one lies on the first dark ring of the other",
          ],
          [1, "The sketch: two curves, and their sum with a small dip"],
          [
            1,
            `$\\theta = \\dfrac{1.22 \\times 500\\times 10^{-9}}{${mm / 1000}} = ${tidy(angle * 1e6, 1)}\\times 10^{-6}$ rad`,
          ],
          [
            1,
            `$s = L\\,\\theta = ${km * 1000} \\times ${tidy(angle * 1e6, 1)}\\times 10^{-6} \\approx ${tidy(angle * km * 1e5, 1)}$ cm`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is the depth of field? Explain with a ray diagram why a smaller opening makes it deeper, and name two other things that change it.",
      guide: [
        [
          1,
          "The range of object distances that looks sharp when the lens is focused on one of them",
        ],
        [
          2,
          "The diagram: a point out of focus meets behind the sensor, and leaves a spot on it",
        ],
        [
          1,
          "A smaller opening makes the cone thinner, so the spot stays below the limit $c$ for more distances",
        ],
        [1, "Deeper with a larger distance, and with a shorter focal length"],
      ],
      figure: {
        label:
          "A lens with an opening. Point A is sharp on the sensor. Point B leaves a blurred spot.",
        draw: cones(85),
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
