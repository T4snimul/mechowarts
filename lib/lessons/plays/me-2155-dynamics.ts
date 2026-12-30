import {
  curve,
  disc,
  spring,
  thrown,
} from "@/data/lessons/me-2155/parts-dynamics";
import {
  bar,
  cos,
  degrees,
  force,
  push,
  sin,
  span,
  surface,
  tan,
  toward,
  turn,
} from "@/data/lessons/me-2155/parts-statics";
import { arrow, box, circle, dot, line, path, text, type Draw } from "../draw";
import type { Play } from "../types";

const g = 9.81;

/** A ball that is thrown from a roof of 15 m. */
const flight = (speed: number, angle: number) => {
  const [vx, vy] = [speed * cos(angle), speed * sin(angle)];
  const time = (vy + Math.sqrt(vy * vy + 2 * g * 15)) / g;
  return { vx, vy, time, far: vx * time, top: 15 + (vy * vy) / (2 * g) };
};

const earth = 6370;
/** Launched level at a height in km, with a speed in km/s. */
const orbit = (height: number, speed: number) => {
  const near = earth + height;
  // One for a circle, two for an escape.
  const q = (speed * speed * near) / ((g / 1000) * earth * earth);
  return {
    near,
    e: q - 1,
    /** The distance from the centre on the other side. */
    far: q < 2 ? (near * q) / (2 - q) : Infinity,
    r: (angle: number) => (near * q) / (1 + (q - 1) * cos(angle)),
  };
};

/** A rod of 0.5 m between a floor and a wall. */
const leaning = (angle: number, a: number) => ({
  b: a / tan(angle),
  omega: a / (0.5 * sin(angle)),
});

/** A crank of 0.1 m with 10 rad/s, and a rod to a piston. */
const crank = (angle: number, rod: number) => {
  const beta = degrees(Math.asin((0.1 * sin(angle)) / rod));
  const omega = (-cos(angle) * 1) / (rod * cos(beta));
  const alpha =
    (10 * sin(angle) - rod * omega * omega * sin(beta)) / (rod * cos(beta));
  return {
    beta,
    omega,
    v: -sin(angle) + rod * omega * sin(beta),
    a:
      -10 * cos(angle) +
      rod * alpha * sin(beta) -
      rod * omega * omega * cos(beta),
  };
};

/** A block of 0.2 kg, a spring of 500 N/m, and a loop. */
const loop = (press: number, r: number) => {
  const energy = 250 * (press / 1000) ** 2;
  const height = energy / (0.2 * g);
  // The cosine from the top, where the track stops to push.
  const leaves = (2 * (height - r)) / (3 * r);
  const state = height >= 2.5 * r ? "round" : height > r ? "falls" : "back";
  return {
    height,
    leaves,
    state,
    push: (2 * (energy - 0.4 * g * r)) / r - 0.2 * g,
  };
};

/** A of 2 kg hits B at rest with 6 m/s. */
const hit = (mass: number, e: number) => ({
  a: (6 * (2 - e * mass)) / (2 + mass),
  b: (12 * (1 + e)) / (2 + mass),
  lost: ((1 - e * e) * mass) / (2 + mass),
});

/** A disc on a slope. The friction is in parts of its weight. */
const disc2 = (angle: number, mu: number) => {
  const need = sin(angle) / 3;
  const most = mu * cos(angle);
  const rolls = need <= most;
  return {
    need,
    most,
    rolls,
    a: g * (sin(angle) - (rolls ? need : most)),
  };
};

/** A ball of 2 kg with 6 m/s hits a rod of 3 kg and 1 m, at the depth h. */
const struck = (h: number, e: number) => {
  const omega = (12 * h * (1 + e)) / (2 * h * h + 1);
  const ball = h * omega - 6 * e;
  return { omega, ball, hinge: 2 * ball + 1.5 * omega - 12 };
};

/** Keeps -0.00 off the sheet. */
const show = (value: number, places = 1) =>
  (Number(value.toFixed(places)) + 0).toFixed(places);

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "curvilinear-motion": {
    knobs: [
      {
        id: "speed",
        name: "Speed",
        unit: "m/s",
        from: 10,
        to: 26,
        step: 0.5,
        start: 15,
      },
      {
        id: "angle",
        name: "Angle",
        unit: "°",
        from: 0,
        to: 80,
        step: 1,
        start: 30,
      },
    ],
    goals: [
      {
        ask: "The roof is 15 m high. Throw the ball level, and hit the flag at 45 m.",
        hint: "A level throw always falls for the same time, $t = \\sqrt{2h/g}$. Then the speed is $45/t$.",
        done: ({ speed, angle }) =>
          angle === 0 && Math.abs(flight(speed, 0).far - 45) <= 0.8,
      },
      {
        ask: "Now hit the flag with the slowest throw.",
        hint: "Every angle has its own speed for this flag. Try angles between 30° and 40°.",
        done: ({ speed, angle }) =>
          speed <= 18 && Math.abs(flight(speed, angle).far - 45) <= 0.8,
      },
      {
        ask: "With 20 m/s, land as far away as you can.",
        hint: "On flat ground 45° is best. From a roof, the ball falls longer anyway, so throw it flatter.",
        done: ({ speed, angle }) =>
          speed === 20 && flight(speed, angle).far >= 53.55,
      },
    ],
    show: ({ speed, angle }) => {
      const { vx, vy, time, far, top } = flight(speed, angle);
      const [x, y, scale] = [92, 380 - 15 * 6.9, 6.9];
      return {
        label: `A ball leaves a roof of 15 metres with ${speed} metres per second at ${angle} degrees. It lands ${far.toFixed(1)} metres away, after ${time.toFixed(2)} seconds.`,
        draw: [
          surface(x, 380, 664, 380, { tone: "soft" }),
          line(16, y, x, y),
          line(x, y, x, 380),
          text(x - 14, 330, "15 m", { at: "end", small: true }),
          path(`M${x + 45 * scale} 380v-44l24 9l-24 9`),
          thrown(x, y, scale, [vx, vy], time, { tone: "action" }),
          dot(x + far * scale, 380, { tone: "action" }),
          force(x, y, angle, speed * 3),
          dot(x, y),
        ],
        read: [
          ["Lands at", `${far.toFixed(1)} m`],
          ["Time", `${time.toFixed(2)} s`],
          ["Highest point", `${top.toFixed(1)} m`],
        ],
      };
    },
  },
  "radial-transverse": {
    knobs: [
      {
        id: "height",
        name: "Launch height",
        unit: "km",
        from: 300,
        to: 2000,
        step: 100,
        start: 500,
      },
      {
        id: "speed",
        name: "Speed",
        unit: "km/s",
        from: 6,
        to: 11,
        step: 0.05,
        start: 7,
      },
    ],
    goals: [
      {
        ask: "The satellite is launched level. From 500 km, give it a round orbit.",
        hint: "On a circle, gravity is just the force to the centre: $v^2/r = gR^2/r^2$.",
        done: ({ height, speed }) => {
          const { near, far } = orbit(height, speed);
          return height === 500 && Math.abs(far - near) <= 150;
        },
      },
      {
        ask: "From 500 km, get to 20 000 km on the other side of the earth.",
        hint: "A little more speed lifts only the other side of the orbit. Go up slowly from the circle.",
        done: ({ height, speed }) =>
          height === 500 &&
          Math.abs(orbit(height, speed).far - earth - 20000) <= 800,
      },
      {
        ask: "Leave the earth for ever, with a speed of 9.9 km/s at most.",
        hint: "Further out, gravity is weaker. The speed to escape is $\\sqrt2$ times the speed on a circle.",
        done: ({ height, speed }) =>
          speed <= 9.9 && orbit(height, speed).far === Infinity,
      },
    ],
    show: ({ height, speed }) => {
      const { near, far, e, r } = orbit(height, speed);
      const [cx, cy] = [470, 205];
      const falls = far < earth;
      const at = (angle: number) => toward(cx, cy, angle, r(angle) / 100);
      // Up to where it leaves the sheet or hits the earth.
      const half: [number, number][] = [];
      for (let angle = 0; angle <= 180; angle += 2) {
        if (1 + e * cos(angle) <= 0.02) break;
        const [x, y] = at(angle);
        if (x < 2 || x > 678 || Math.abs(y - cy) > 212) break;
        if (r(angle) < earth) break;
        half.push([x, y]);
      }
      const state =
        far === Infinity
          ? "escapes"
          : falls
            ? "hits the earth"
            : Math.abs(far - near) <= 150
              ? "a circle"
              : "an ellipse";
      const other =
        far === Infinity
          ? "never comes back"
          : falls
            ? "does not get there"
            : `${Math.round((far - earth) / 10) * 10} km`;
      return {
        label: `A satellite is launched level at ${height} kilometres with ${speed} kilometres per second. Its way: ${state}. On the other side: ${other}.`,
        draw: [
          circle(cx, cy, earth / 100, "earth"),
          curve(half, { tone: "action" }),
          falls || far === Infinity
            ? []
            : curve(
                half.map(([x, y]): [number, number] => [x, 2 * cy - y]),
                { tone: "action" },
              ),
          dot(cx + near / 100, cy),
          arrow(cx + near / 100, cy, cx + near / 100, cy - speed * 9),
          text(cx + near / 100 + 18, cy - speed * 9 + 8, "v", { at: "start" }),
        ],
        read: [
          ["Way", state],
          ["Other side", other],
        ],
      };
    },
  },
  "plane-motion-velocity": {
    knobs: [
      {
        id: "angle",
        name: "Rod and floor",
        unit: "°",
        from: 20,
        to: 70,
        step: 1,
        start: 60,
      },
      {
        id: "speed",
        name: "Velocity of A",
        unit: "m/s",
        from: 0.5,
        to: 1.5,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The rod is 0.5 m long. Where are both ends equally fast?",
        hint: "The speeds are as the distances from C. When are CA and CB equal?",
        done: ({ angle }) => angle === 45,
      },
      {
        ask: "Now let B be twice as fast as A.",
        hint: "CB has to be twice CA. So $\\tan\\theta = \\tfrac12$.",
        done: ({ angle, speed }) =>
          Math.abs(leaning(angle, speed).b / speed - 2) <= 0.08,
      },
      {
        ask: "Move A with 1.5 m/s, but let the rod turn as slowly as you can.",
        hint: "$\\omega = v_A/CA$, so C must be far away from A.",
        done: ({ angle, speed }) =>
          speed === 1.5 && leaning(angle, speed).omega <= 3.25,
      },
    ],
    show: ({ angle, speed }) => {
      const { b, omega } = leaning(angle, speed);
      const [ax, by] = [120 + 300 * cos(angle), 340 - 300 * sin(angle)];
      return {
        label: `A rod of 0.5 metres leans on a wall at ${angle} degrees with the floor. A moves right with ${speed} metres per second, and B slides down with ${b.toFixed(2)}. The rod turns with ${omega.toFixed(2)} radians per second about C.`,
        draw: [
          line(120, 20, 120, 340, { tone: "soft" }),
          line(120, 340, 660, 340, { tone: "soft" }),
          line(ax, 340, ax, by, { tone: "soft", dashed: true }),
          line(120, by, ax, by, { tone: "soft", dashed: true }),
          bar(ax, 340, 120, by, 12),
          dot(ax, by),
          text(ax + 16, by - 18, "C", { at: "start" }),
          text(ax, 374, "A"),
          text(100, by - 14, "B", { at: "end" }),
          arrow(ax, 340, ax + 40 * speed, 340, { tone: "action" }),
          text(ax + 40 * speed + 14, 314, "v_A", {
            tone: "action",
            at: "start",
          }),
          arrow(120, by, 120, by + 40 * b, { tone: "action" }),
          text(102, by + Math.max(40 * b - 8, 28), "v_B", {
            tone: "action",
            at: "end",
          }),
        ],
        read: [
          ["Velocity of B", `${b.toFixed(2)} m/s`],
          ["The rod turns with", `${omega.toFixed(2)} rad/s`],
        ],
      };
    },
  },
  "mechanism-acceleration": {
    knobs: [
      {
        id: "angle",
        name: "Crank angle",
        unit: "°",
        from: 0,
        to: 180,
        step: 1,
        start: 30,
      },
      {
        id: "rod",
        name: "Rod length",
        unit: "m",
        from: 0.2,
        to: 0.5,
        step: 0.01,
        start: 0.3,
      },
    ],
    goals: [
      {
        ask: "The crank has 0.1 m and 10 rad/s. Find an angle where the rod does not turn.",
        hint: "Then both ends of the rod have the same velocity, and B can only move level.",
        done: ({ angle, rod }) => Math.abs(crank(angle, rod).omega) <= 0.06,
      },
      {
        ask: "With a rod of 0.3 m, find where the piston is fastest.",
        hint: "It is before 90°. Where the piston is fastest, its acceleration is zero.",
        done: ({ angle, rod }) =>
          rod === 0.3 && Math.abs(crank(angle, rod).a) <= 0.4,
      },
      {
        ask: "At a crank angle of 0°, bring the acceleration of the piston down to 12 m/s².",
        hint: "There it is $r\\omega^2(1 + r/l)$. A long rod makes it smaller.",
        done: ({ angle, rod }) =>
          angle === 0 && Math.abs(crank(angle, rod).a) <= 12.1,
      },
    ],
    show: ({ angle, rod }) => {
      const { beta, omega, v, a } = crank(angle, rod);
      const scale = 740;
      const [bx, by] = toward(130, 210, angle, 0.1 * scale);
      const dx = bx + rod * cos(beta) * scale;
      const way = (value: number) => (value < 0 ? "left" : "right");
      return {
        label: `A crank of 0.1 metres at ${angle} degrees and a rod of ${rod} metres. The piston moves with ${show(Math.abs(v), 2)} metres per second, and its acceleration is ${show(a)}.`,
        draw: [
          circle(130, 210, 0.1 * scale, [], { tone: "soft", dashed: true }),
          line(Math.max(dx - 60, 152), 238, dx + 90, 238, { tone: "soft" }),
          line(130, 210, bx, by),
          line(bx, by, dx, 210),
          box(dx - 28, 186, 56, 48),
          dot(130, 210),
          dot(bx, by),
          dot(dx, 210),
          text(130, 238, "A"),
          text(...toward(bx, by, angle + 45, 28), "B"),
          Math.abs(v) > 0.02
            ? [
                arrow(dx, 156, dx + 60 * v, 156, { tone: "action" }),
                text(dx + 18, 142, "v", { tone: "action", at: "start" }),
              ]
            : [],
          Math.abs(a) > 0.3
            ? [
                arrow(dx, 272, dx + 7 * a, 272),
                text(a < 0 ? dx + 18 : dx + 7 * a + 16, 272, "a", {
                  at: "start",
                }),
              ]
            : [],
        ],
        read: [
          [
            "Piston",
            Math.abs(v) < 0.005
              ? "stands still"
              : `${Math.abs(v).toFixed(2)} m/s, to the ${way(v)}`,
          ],
          [
            "Acceleration",
            Math.abs(a) < 0.05
              ? "zero"
              : `${Math.abs(a).toFixed(1)} m/s², to the ${way(a)}`,
          ],
          ["The rod turns with", `${show(Math.abs(omega), 2)} rad/s`],
        ],
      };
    },
  },
  "conservative-forces": {
    knobs: [
      {
        id: "press",
        name: "Spring pressed by",
        unit: "mm",
        from: 20,
        to: 130,
        step: 1,
        start: 60,
      },
      {
        id: "r",
        name: "Radius of the loop",
        unit: "m",
        from: 0.2,
        to: 0.6,
        step: 0.05,
        start: 0.4,
      },
    ],
    goals: [
      {
        ask: "The block has 0.2 kg and the spring 500 N/m. With a radius of 0.4 m, press the spring just enough for the whole loop.",
        hint: "At the top $v^2 = gr$, so $\\tfrac12kx^2 = \\tfrac52mgr$.",
        done: ({ press, r }) =>
          r === 0.4 && press <= 91 && loop(press, r).state === "round",
      },
      {
        ask: "Make the loop 0.6 m, and give the block just the energy to reach the height of its top. Does it get there?",
        hint: "The energy has to be $mg(2r)$. Read the height that it is enough for.",
        done: ({ press, r }) =>
          r === 0.6 && Math.abs(loop(press, r).height - 1.2) <= 0.03,
      },
      {
        ask: "Press the spring by 100 mm. What is the biggest loop that the block still goes around?",
        hint: "Turn the condition around: $r = kx^2/(5mg)$.",
        done: ({ press, r }) => press === 100 && r === 0.5,
      },
    ],
    show: ({ press, r }) => {
      const { height, leaves, state, push: onTrack } = loop(press, r);
      const scale = 290;
      const [cx, cy, big] = [440, 384 - r * scale, r * scale];
      const at = (angle: number) => toward(cx, cy, angle - 90, big);
      const until =
        state === "round"
          ? 360
          : state === "back"
            ? degrees(Math.acos(1 - height / r))
            : 180 - degrees(Math.acos(leaves));
      const way = Array.from({ length: 61 }, (_, i) => at((until * i) / 60));
      // Off the track it is a thrown body, until it is on the circle again.
      const fall: [number, number][] = [];
      if (state === "falls") {
        const [x, y] = way[60];
        const v = Math.sqrt(g * r * leaves);
        const lean = Math.sqrt(1 - leaves * leaves);
        for (let t = 0; t < 2; t += 0.01) {
          const px = x - v * leaves * t * scale;
          const py = y - (v * lean * t - 4.905 * t * t) * scale;
          if (t > 0.05 && Math.hypot(px - cx, py - cy) > big) break;
          fall.push([px, py]);
        }
      }
      const spot = state === "round" ? at(180) : way[60];
      return {
        label: `A spring pressed by ${press} millimetres shoots a block into a loop with a radius of ${r} metres. The energy is enough for a height of ${height.toFixed(2)} metres. ${state === "round" ? "The block goes all the way around." : state === "falls" ? "The block leaves the track before the top." : "The block slides back."}`,
        draw: [
          line(20, 384, 664, 384, { tone: "soft" }),
          line(20, 330, 20, 384, { tone: "soft" }),
          spring(
            20,
            366,
            150 - press * 0.6,
            366,
            {},
            { turns: 6, wide: 10, lead: 6 },
          ),
          box(150 - press * 0.6, 350, 34, 34),
          circle(cx, cy, big, [], { tone: "soft" }),
          line(184 - press * 0.6, 384, cx, 384, { tone: "action" }),
          curve(way, { tone: "action" }),
          fall.length > 1 ? curve(fall, { tone: "action", dashed: true }) : [],
          dot(...spot),
        ],
        read: [
          ["Energy for a height of", `${height.toFixed(2)} m`],
          [
            "The block",
            state === "round"
              ? "goes all the way around"
              : state === "falls"
                ? `falls off at ${(r * (1 + leaves)).toFixed(2)} m`
                : "slides back",
          ],
          [
            "Push of the track at the top",
            state === "round" ? `${show(Math.max(0, onTrack))} N` : "not there",
          ],
        ],
      };
    },
  },
  impact: {
    knobs: [
      {
        id: "mass",
        name: "Mass of B",
        unit: "kg",
        from: 0.5,
        to: 8,
        step: 0.5,
        start: 1,
      },
      { id: "e", name: "e", from: 0, to: 1, step: 0.05, start: 0.5 },
    ],
    goals: [
      {
        ask: "A has 2 kg and hits B, which is at rest. Let A stop, and lose no energy.",
        hint: "No energy is lost for $e = 1$. Then try which mass takes everything from A.",
        done: ({ mass, e }) => e === 1 && mass === 2,
      },
      {
        ask: "Let A come back with at least 3 m/s.",
        hint: "Think of a ball that jumps back from a wall. B has to be heavy, and $e$ high.",
        done: ({ mass, e }) => hit(mass, e).a <= -2.999,
      },
      {
        ask: "Lose at least 75% of the energy in the hit.",
        hint: "The loss is biggest when they stay together. Then it is $m_B/(m_A + m_B)$.",
        done: ({ mass, e }) => hit(mass, e).lost >= 0.7499,
      },
    ],
    show: ({ mass, e }) => {
      const { a, b, lost } = hit(mass, e);
      const big = 26 * Math.cbrt(mass);
      const small = 26 * Math.cbrt(2);
      const velocity = (
        x: number,
        y: number,
        r: number,
        v: number,
        w: string,
      ) =>
        Math.abs(v) < 0.05
          ? text(x, y + r + 28, "0", { tone: "action" })
          : [
              arrow(
                x + Math.sign(v) * r,
                y,
                x + Math.sign(v) * (r + 14) + v * 14,
                y,
                { tone: "action" },
              ),
              text(x + Math.sign(v) * (r + 26) + v * 7, y - 32, w, {
                tone: "action",
              }),
            ];
      return {
        label: `A of 2 kilograms hits B of ${mass} kilograms with 6 metres per second. After it, A moves with ${show(a)} and B with ${show(b)} metres per second. ${Math.round(lost * 100)} percent of the energy is lost.`,
        draw: [
          text(16, 30, "before", { at: "start", small: true }),
          circle(200, 105, small, "A"),
          velocity(200, 105, small, 6, "6"),
          circle(420, 105, big, "B"),
          line(20, 200, 660, 200, { tone: "soft", dashed: true }),
          text(16, 230, "after", { at: "start", small: true }),
          circle(250, 305, small, "A"),
          velocity(250, 305, small, a, show(Math.abs(a))),
          circle(420, 305, big, "B"),
          velocity(420, 305, big, b, show(b)),
        ],
        read: [
          [
            "A after it",
            Math.abs(a) < 0.05
              ? "stops"
              : `${Math.abs(a).toFixed(1)} m/s, ${a > 0 ? "forward" : "back"}`,
          ],
          ["B after it", `${b.toFixed(1)} m/s`],
          ["Energy lost", `${Math.round(lost * 100)}%`],
        ],
      };
    },
  },
  "rigid-body-kinetics": {
    knobs: [
      {
        id: "angle",
        name: "Slope",
        unit: "°",
        from: 5,
        to: 50,
        step: 1,
        start: 20,
      },
      {
        id: "mu",
        name: "Coefficient of friction",
        from: 0.05,
        to: 0.5,
        step: 0.01,
        start: 0.3,
      },
    ],
    goals: [
      {
        ask: "On a slope of 30°, find the smallest coefficient with which the disc still rolls.",
        hint: "Rolling needs $\\mu \\ge \\tfrac13\\tan\\theta$.",
        done: ({ angle, mu }) =>
          angle === 30 && disc2(angle, mu).rolls && mu <= 0.205,
      },
      {
        ask: "With a coefficient of 0.3, find the steepest slope on which it still rolls.",
        hint: "Now $\\tan\\theta = 3\\mu$.",
        done: ({ angle, mu }) =>
          mu === 0.3 && angle >= 41 && disc2(angle, mu).rolls,
      },
      {
        ask: "On a slope of 40°, let the centre get an acceleration of 5.5 m/s² or more.",
        hint: "Rolling gives only $\\tfrac23g\\sin\\theta$. With less friction the disc slips, and more is left for the way down.",
        done: ({ angle, mu }) => angle === 40 && disc2(angle, mu).a >= 5.5,
      },
    ],
    show: ({ angle, mu }) => {
      const { need, most, rolls, a } = disc2(angle, mu);
      // The contact point is in the middle of the slope.
      const long = Math.min(560 / cos(angle), 330 / sin(angle));
      const mid: [number, number] = [320, 230];
      const [x, y] = toward(...mid, 90 - angle, 80);
      const high = toward(...mid, 180 - angle, long / 2);
      const low = toward(...mid, -angle, long / 2);
      const [tx, ty] = toward(x, y, -angle, 80 + a * 14);
      const pull = 30 + 260 * Math.min(need, most);
      const [fx, fy] = toward(...mid, 180 - angle, pull);
      // Its name, above the slope and beside the disc.
      const beside = toward(...mid, 180 - angle, Math.max(pull + 18, 106));
      return {
        label: `A disc on a slope of ${angle} degrees with a coefficient of friction of ${mu}. It ${rolls ? "rolls" : "slips"}, and its centre has an acceleration of ${a.toFixed(2)} metres per second squared.`,
        draw: [
          surface(...high, ...low, { tone: "soft" }),
          disc(x, y, 80),
          arrow(x, y, tx, ty, { tone: "action" }),
          text(tx + 8, ty - 26, "a", { tone: "action", at: "start" }),
          turn(x, y, 48, 190, rolls ? 60 : 120, {}),
          arrow(...mid, fx, fy),
          text(...toward(...beside, 90 - angle, 24), "F"),
          dot(...mid),
        ],
        read: [
          ["The disc", rolls ? "rolls" : "slips"],
          ["Friction to roll", `${need.toFixed(3)} of its weight`],
          ["Highest friction", `${most.toFixed(3)} of its weight`],
          ["Acceleration", `${a.toFixed(2)} m/s²`],
        ],
      };
    },
  },
  "rigid-body-impulse": {
    knobs: [
      {
        id: "h",
        name: "Height below the hinge",
        unit: "m",
        from: 0.1,
        to: 1,
        step: 0.01,
        start: 0.9,
      },
      { id: "e", name: "e", from: 0, to: 1, step: 0.05, start: 0.5 },
    ],
    goals: [
      {
        ask: "The rod has 3 kg and 1 m, the ball 2 kg and 6 m/s. Hit the rod where the hinge feels nothing.",
        hint: "Too high, and the hinge must hold the rod back. Too low, and the hinge must push it forward. The place is at two thirds of the length.",
        done: ({ h, e }) => Math.abs(struck(h, e).hinge) <= 0.25,
      },
      {
        ask: "Let the ball stop dead, with $e = 0.5$.",
        hint: "With this rod it stops when $m_Bh^2$ is $e$ times the moment of inertia of the rod, 1 kg·m².",
        done: ({ h, e }) => e === 0.5 && Math.abs(struck(h, e).ball) <= 0.1,
      },
      {
        ask: "Make the rod turn as fast as you can.",
        hint: "Use $e = 1$. The lowest point is not the best: try the depths between 0.6 m and 0.8 m.",
        done: ({ h, e }) => struck(h, e).omega >= 8.47,
      },
    ],
    show: ({ h, e }) => {
      const { omega, ball, hinge } = struck(h, e);
      const y = 70 + h * 290;
      const still = Math.abs(ball) < 0.05;
      const free = Math.abs(hinge) <= 0.25;
      const pull: Draw = free
        ? []
        : hinge > 0
          ? arrow(349, 70, 363 + 12 * hinge, 70)
          : arrow(331, 70, 317 + 12 * hinge, 70);
      return {
        label: `A ball hits a hanging rod ${h} metres below its hinge. The rod then turns with ${omega.toFixed(2)} radians per second, the ball moves with ${show(ball, 2)} metres per second, and the hinge gives an impulse of ${show(hinge, 2)} newton seconds.`,
        draw: [
          surface(400, 34, 280, 34, { tone: "soft" }),
          path("M340 70l-20 -36h40z"),
          bar(340, 70, 340, 360, 18),
          dot(340, 70),
          pull,
          circle(311, y, 20),
          push(291, y, 0, 132, { tone: "soft" }),
          text(150, y, "6", { at: "end" }),
          turn(340, 70, 316, -88, -88 + Math.max(6, omega * 3.4), {
            tone: "action",
          }),
          span(560, 70, 560, y, `${h} m`),
        ],
        read: [
          ["The rod turns with", `${omega.toFixed(2)} rad/s`],
          [
            "The ball",
            still
              ? "stops"
              : `${Math.abs(ball).toFixed(2)} m/s, ${ball > 0 ? "forward" : "back"}`,
          ],
          [
            "Impulse of the hinge",
            free
              ? "almost nothing"
              : `${Math.abs(hinge).toFixed(1)} N·s, ${hinge > 0 ? "forward" : "back"}`,
          ],
        ],
      };
    },
  },
};
