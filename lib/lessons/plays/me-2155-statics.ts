import {
  bar,
  block,
  cos,
  degrees,
  force,
  name,
  pin,
  push,
  roller,
  shape,
  sin,
  span,
  tidy,
  toward,
  turn,
} from "@/data/lessons/me-2155/parts-statics";
import { arrow, circle, dot, graph, line, path, placeIn, text } from "../draw";
import type { Play } from "../types";

/** 300 N at 40 degrees to the left of upwards, and T to the right of it. */
const together = (size: number, angle: number) => {
  const x = size * sin(angle) - 300 * sin(40);
  const y = size * cos(angle) + 300 * cos(40);
  return { x, y, size: Math.hypot(x, y), lean: degrees(Math.atan2(x, y)) };
};

/** The moment about O of a force at A, which is (0.4, 0.3) m from it. */
const moment = (size: number, angle: number) =>
  size * (0.4 * sin(angle) - 0.3 * cos(angle));

/** A block of 400 N on a slope with a static coefficient of 0.3. */
const onSlope = (angle: number, press: number) => {
  // The friction that keeps it at rest: plus is up the slope.
  const need = 400 * sin(angle) - press * cos(angle);
  const most = 0.3 * (400 * cos(angle) + press * sin(angle));
  const state =
    Math.abs(need) <= most
      ? "stays"
      : need > 0
        ? "slides down"
        : angle > 0
          ? "slides up"
          : "slides away";
  return { need, most, state };
};

/** What the hand has to hold when a boat pulls with 9000 N. */
const hand = (turns: number, mu: number) =>
  9000 * Math.exp(-mu * 2 * Math.PI * turns);

/** A bridge of 8 m with 24 kN below its top: the forces in its bars. */
const bridge = (height: number, from: number) => {
  const left = (24 * (8 - from)) / 8;
  const right = 24 - left;
  return {
    left,
    right,
    ab: (left * Math.hypot(from, height)) / height,
    bd: (right * Math.hypot(8 - from, height)) / height,
    chord: (left * from) / height,
  };
};

/** The centroid of a plate of 12 by 8 cm with a round hole. */
const holed = (x: number, r: number) => {
  const hole = Math.PI * r * r;
  return (96 * 6 - hole * x) / (96 - hole);
};

const inertia = (b: number, h: number) => (b * h ** 3) / 12;
const spinning = (mass: number, r: number) => 2 * mass * r * r;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "force-addition": {
    knobs: [
      {
        id: "size",
        name: "Pull T",
        unit: "N",
        from: 100,
        to: 500,
        step: 5,
        start: 200,
      },
      {
        id: "angle",
        name: "T from the vertical",
        unit: "°",
        from: 0,
        to: 90,
        step: 1,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "The resultant must be vertical. T is 30° from the vertical. How strong is it?",
        hint: "The parts to the side have to cancel: $T\\sin 30° = 300\\sin 40°$.",
        done: ({ size, angle }) =>
          angle === 30 && Math.abs(together(size, angle).x) <= 4,
      },
      {
        ask: "Again a vertical resultant, but now with the smallest T that can do it.",
        hint: "The tip of the 300 N has to get to the vertical line. The shortest way is at a right angle to it.",
        done: ({ size, angle }) =>
          size <= 195 && Math.abs(together(size, angle).x) <= 4,
      },
      {
        ask: "Get at least 500 N straight up, with T at most 340 N.",
        hint: "Turn T upwards, so that it helps more. Then make it bigger, until R is vertical again.",
        done: ({ size, angle }) =>
          size <= 340 &&
          Math.abs(together(size, angle).x) <= 4 &&
          together(size, angle).y >= 500,
      },
    ],
    show: ({ size, angle }) => {
      const all = together(size, angle);
      const [px, py] = toward(300, 385, 130, 300 * 0.42);
      const [tx, ty] = toward(300, 385, 90 - angle, size * 0.42);
      const [rx, ry] = [300 + all.x * 0.42, 385 - all.y * 0.42];
      const side = rx < 299 ? -1 : 1;
      const upright = Math.abs(all.x) <= 4;
      return {
        label: `A pull of 300 newtons, 40 degrees to the left of the vertical, and T with ${size} newtons, ${angle} degrees to the right of it. Their resultant has ${all.size.toFixed(0)} newtons.`,
        draw: [
          line(300, 385, 300, 30, { dashed: true, tone: "soft" }),
          arrow(300, 385, px, py),
          text(px - 14, py, "300 N", { at: "end" }),
          arrow(300, 385, tx, ty),
          text(tx + 16, ty, "T", { at: "start" }),
          line(px, py, rx, ry, { dashed: true, tone: "soft" }),
          line(tx, ty, rx, ry, { dashed: true, tone: "soft" }),
          arrow(300, 385, rx, ry, { tone: "action" }),
          text(rx + side * 26, ry - 18, "R", { tone: "action" }),
          dot(300, 385),
        ],
        read: [
          ["Resultant", `${all.size.toFixed(0)} N`],
          [
            "Direction",
            upright
              ? "vertical"
              : `${Math.abs(all.lean).toFixed(0)}° to the ${all.x < 0 ? "left" : "right"}`,
          ],
        ],
      };
    },
  },
  "rigid-body-equilibrium": {
    knobs: [
      {
        id: "size",
        name: "Force",
        unit: "N",
        from: 20,
        to: 200,
        step: 10,
        start: 100,
      },
      {
        id: "angle",
        name: "Direction",
        unit: "°",
        from: 0,
        to: 355,
        step: 5,
        start: 270,
      },
    ],
    goals: [
      {
        ask: "The lever is 0.5 m long. With 200 N, turn it counterclockwise as strongly as you can.",
        hint: "The arm d is longest when the force stands at a right angle to the lever.",
        done: ({ size, angle }) => moment(size, angle) >= 99.5,
      },
      {
        ask: "Push with the full 200 N, but so that it hardly turns: 4 N·m at most.",
        hint: "A force has no moment when its line goes through O.",
        done: ({ size, angle }) =>
          size === 200 && Math.abs(moment(size, angle)) <= 4,
      },
      {
        ask: "Make about 40 N·m clockwise with the smallest force.",
        hint: "Use the longest arm again, but in the other direction. Then $F = M/d$.",
        done: ({ size, angle }) => size <= 80 && moment(size, angle) <= -39.5,
      },
    ],
    show: ({ size, angle }) => {
      const m = moment(size, angle);
      const arm = Math.abs(m) / size;
      const [ax, ay] = [376, 168];
      const [ux, uy] = [cos(angle), -sin(angle)];
      // Where the line of the force comes closest to O.
      const along = (200 - ax) * ux + (300 - ay) * uy;
      const [fx, fy] = [ax + along * ux, ay + along * uy];
      const [tipX, tipY] = toward(ax, ay, angle, 30 + size * 0.45);
      // Beside the arrow, on the side that is further from the lever.
      const beside = moment(1, angle) > 0 ? angle - 90 : angle + 90;
      const [nameX, nameY] = toward(tipX, tipY, beside, 26);
      return {
        label: `A lever from O to A, 0.4 metres to the right and 0.3 up. A force of ${size} newtons at A points at ${angle} degrees. Its line is ${arm.toFixed(2)} metres from O.`,
        draw: [
          bar(200, 300, ax, ay, 14),
          circle(200, 300, 12, []),
          name(200, 300, 235, 36, "O"),
          line(ax, ay, fx, fy, { dashed: true, tone: "soft" }),
          arm > 0.03
            ? [
                line(200, 300, fx, fy, { dashed: true }),
                arm > 0.12
                  ? text(
                      (200 + fx) / 2 + (along > 1 ? 26 : -26) * ux,
                      (300 + fy) / 2 + (along > 1 ? 26 : -26) * uy,
                      "d",
                    )
                  : [],
              ]
            : [],
          arrow(ax, ay, tipX, tipY, { tone: "action" }),
          text(nameX, nameY, "F", { tone: "action" }),
          dot(ax, ay),
          Math.abs(m) > 4
            ? turn(200, 300, 78, m > 0 ? 130 : 200, m > 0 ? 200 : 130, {
                tone: "action",
              })
            : [],
        ],
        read: [
          ["Arm d", `${arm.toFixed(2)} m`],
          [
            "Moment about O",
            `${Math.abs(m).toFixed(0)} N·m ${Math.abs(m) < 0.5 ? "" : m > 0 ? "counterclockwise" : "clockwise"}`.trim(),
          ],
        ],
      };
    },
  },
  "dry-friction": {
    knobs: [
      {
        id: "angle",
        name: "Slope",
        unit: "°",
        from: 0,
        to: 40,
        step: 1,
        start: 30,
      },
      {
        id: "press",
        name: "Level push P",
        unit: "N",
        from: 0,
        to: 450,
        step: 5,
        start: 150,
      },
    ],
    goals: [
      {
        ask: "The block weighs 400 N, and the static coefficient is 0.3. Take the push away. What is the steepest slope where it stays?",
        hint: "Without a push it slips at the angle of friction, $\\tan\\varphi_s = 0.3$.",
        done: ({ angle, press }) =>
          press === 0 && angle >= 16 && onSlope(angle, press).state === "stays",
      },
      {
        ask: "Set the slope to 30°. Hold the block with the smallest push.",
        hint: "Now it is about to slide down, so friction helps you with all it has.",
        done: ({ angle, press }) =>
          angle === 30 &&
          press <= 100 &&
          onSlope(angle, press).state === "stays",
      },
      {
        ask: "Still at 30°: how hard can you push before the block slides up?",
        hint: "Friction points down the slope now. The push also makes N bigger, so go above 400 N.",
        done: ({ angle, press }) =>
          angle === 30 &&
          press >= 415 &&
          onSlope(angle, press).state === "stays",
      },
    ],
    show: ({ angle, press }) => {
      const { need, most, state } = onSlope(angle, press);
      const [x, y] = [250, 370 - 190 * (sin(angle) / cos(angle))];
      const left = toward(x, y, angle + 180, 45);
      const [hitX, hitY] = toward(...left, angle + 90, 50);
      const friction = Math.min(Math.abs(need), most);
      const up = need > 0 ? 0 : 180;
      // A little above the surface, so that both can be seen.
      const [sideX, sideY] = toward(x, y, angle + up, 53);
      const [footX, footY] = toward(sideX, sideY, angle + 90, 9);
      const long = 14 + friction * 0.32;
      const [tipX, tipY] = toward(footX, footY, angle + up, long);
      const [nameX, nameY] = toward(
        ...toward(tipX, tipY, angle + up, 20),
        angle + 90,
        15,
      );
      return {
        label: `A block on a slope of ${angle} degrees with a level push of ${press} newtons. To stay, it needs ${Math.abs(need).toFixed(0)} newtons of friction, and the surface can give ${most.toFixed(0)}. It ${state}.`,
        draw: [
          angle > 0
            ? shape([
                [60, 370],
                [440, 370],
                [440, 370 - (380 * sin(angle)) / cos(angle)],
              ])
            : line(60, 370, 440, 370),
          block(x, y, 90, 60, angle),
          press > 0
            ? [
                push(hitX - 3, hitY, 0, 16 + press * 0.17),
                text(hitX - 26 - press * 0.17, hitY, "P", { at: "end" }),
              ]
            : [],
          friction > 1
            ? [
                arrow(footX, footY, tipX, tipY, { tone: "action" }),
                text(nameX, nameY, "F", { tone: "action" }),
              ]
            : [],
          line(490, 370, 660, 370),
          path(`M505 370v${(-Math.abs(need) * 0.62).toFixed(1)}h50V370z`, {
            fill: true,
            tone: state === "stays" ? "action" : "ink",
          }),
          path(`M600 370v${(-most * 0.62).toFixed(1)}h50V370z`),
          text(530, 396, "needs", { small: true }),
          text(625, 396, "limit", { small: true }),
        ],
        read: [
          ["Friction needed", `${Math.abs(need).toFixed(0)} N`],
          ["Limit", `${most.toFixed(0)} N`],
          ["The block", state],
        ],
      };
    },
  },
  "wedge-belt-friction": {
    knobs: [
      {
        id: "turns",
        name: "Turns around the post",
        from: 0.25,
        to: 5,
        step: 0.25,
        start: 0.5,
      },
      {
        id: "mu",
        name: "Coefficient",
        from: 0.1,
        to: 0.5,
        step: 0.05,
        start: 0.3,
      },
    ],
    goals: [
      {
        ask: "A boat pulls with 9000 N. The coefficient is 0.3. Hold it with at most 100 N, and with as few turns as you can.",
        hint: "$\\ln(9000/100) = 4.5$. Divide by 0.3 to get the angle in radians, and by $2\\pi$ to get turns.",
        done: ({ turns, mu }) =>
          Math.abs(mu - 0.3) < 0.001 && turns <= 2.5 && hand(turns, mu) <= 100,
      },
      {
        ask: "The rope gets wet, and the coefficient falls to 0.1. How many turns do you need to hold it with 1000 N?",
        hint: "A third of the friction would need three times the turns for the same result. But now you may pull with more.",
        done: ({ turns, mu }) =>
          Math.abs(mu - 0.1) < 0.001 && turns <= 3.5 && hand(turns, mu) <= 1000,
      },
      {
        ask: "There is only room for one and a half turns. Which coefficient is just enough for a hand with 250 N?",
        hint: "$\\mu_s = \\ln(9000/250)/(3\\pi)$.",
        done: ({ turns, mu }) =>
          turns === 1.5 && mu < 0.401 && hand(turns, mu) <= 250,
      },
    ],
    show: ({ turns, mu }) => {
      const pull = hand(turns, mu);
      const sheet = {
        at: [80, 56, 520, 290] as [number, number, number, number],
        x: [0, 5] as [number, number],
        y: [0, 9] as [number, number],
      };
      const [x, y] = placeIn(sheet)(turns, pull / 1000);
      const wraps = Array.from({ length: Math.ceil(turns) }, (_, i) => {
        const top = 92 + i * 22;
        return `M500 ${top}q35 14 70 0`;
      }).join("");
      return {
        label: `A rope goes ${turns} times around a post. The graph shows how the pull of the hand falls with the turns. It is ${pull.toFixed(0)} newtons here.`,
        draw: [
          graph({
            ...sheet,
            xName: "turns",
            yName: "hand, kN",
            curves: [{ f: (n) => hand(n, mu) / 1000 }],
            xMarks: [1, 2, 3, 4],
            yMarks: [3, 6, 9],
          }),
          line(x, y, x, 346, { dashed: true, tone: "action" }),
          dot(x, y, { tone: "action" }),
          path(
            "M500 70A35 10 0 0 1 570 70A35 10 0 0 1 500 70M500 70V214H570V70",
          ),
          path(wraps, { tone: "action" }),
        ],
        read: [
          ["Boat", "9000 N"],
          ["Hand", pull < 1 ? "less than 1 N" : `${pull.toFixed(0)} N`],
        ],
      };
    },
  },
  "truss-joints": {
    knobs: [
      {
        id: "height",
        name: "Height",
        unit: "m",
        from: 1,
        to: 6,
        step: 0.5,
        start: 1.5,
      },
      {
        id: "from",
        name: "Load, from A",
        unit: "m",
        from: 2,
        to: 6,
        step: 0.5,
        start: 4,
      },
    ],
    goals: [
      {
        ask: "The load hangs in the middle. No bar may be pushed with more than 20 kN. Use the lowest truss that works.",
        hint: "At A, the slanting bar has to give 12 kN downwards. The flatter it is, the bigger its force.",
        done: ({ height, from }) =>
          from === 4 && height <= 3 && bridge(height, from).ab <= 20.01,
      },
      {
        ask: "Still in the middle: bring the pull in the bottom bars down to 8 kN.",
        hint: "At A, it is 12 kN times 4 m over the height.",
        done: ({ height, from }) =>
          from === 4 && bridge(height, from).chord <= 8.01,
      },
      {
        ask: "The support at A should carry 18 kN, and the bottom bars at most 12 kN. Again, as low as possible.",
        hint: "Bring the load closer to A: $A = 24(8 - x)/8$. Then look at the height.",
        done: ({ height, from }) => {
          const { left, chord } = bridge(height, from);
          return left > 17.9 && left < 18.1 && chord <= 12.01 && height <= 3;
        },
      },
    ],
    show: ({ height, from }) => {
      const all = bridge(height, from);
      const [ax, dx, y] = [164, 516, 320];
      const [cx, top] = [ax + from * 44, y - height * 44];
      const slope = degrees(Math.atan2(height, from));
      const fall = degrees(Math.atan2(height, 8 - from));
      return {
        label: `A truss from A to D, 8 metres long and ${height} metres high. A load of 24 kilonewtons hangs ${from} metres from A. The left slanting bar is pushed with ${all.ab.toFixed(1)}, the right one with ${all.bd.toFixed(1)}, and the bottom is pulled with ${all.chord.toFixed(1)} kilonewtons.`,
        draw: [
          path(`M${ax} ${y}L${cx} ${top}L${dx} ${y}`),
          path(`M${ax} ${y}H${dx}M${cx} ${y}V${top}`, { tone: "action" }),
          pin(ax, y),
          roller(dx, y),
          [
            [ax, y],
            [cx, y],
            [cx, top],
            [dx, y],
          ].map(([a, b]) => dot(a, b)),
          name(
            (ax + cx) / 2,
            (y + top) / 2,
            slope + 90,
            34,
            `${tidy(all.ab)} C`,
          ),
          name(
            (dx + cx) / 2,
            (y + top) / 2,
            90 - fall,
            34,
            `${tidy(all.bd)} C`,
          ),
          text(
            from >= 4 ? (ax + cx) / 2 + 12 : (cx + dx) / 2 - 12,
            y + 28,
            `${tidy(all.chord)} T`,
            { tone: "action" },
          ),
          force(cx, y, 270, 48),
          text(cx, y + 76, "24 kN"),
          text(ax - 30, y - 12, "A", { at: "end" }),
          text(dx + 30, y - 12, "D", { at: "start" }),
        ],
        read: [
          ["Support A", `${tidy(all.left)} kN`],
          ["Support D", `${tidy(all.right)} kN`],
          ["Upright bar", "24 kN tension"],
        ],
      };
    },
  },
  "composite-centroid": {
    knobs: [
      {
        id: "x",
        name: "Middle of the hole",
        unit: "cm",
        from: 3.5,
        to: 8.5,
        step: 0.5,
        start: 4,
      },
      {
        id: "r",
        name: "Radius of the hole",
        unit: "cm",
        from: 0.5,
        to: 3,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The plate is 12 cm long. Its support is under the centroid. Bring it to 6.5 cm from the left.",
        hint: "Less material on the left moves the centroid to the right. Make the hole there bigger.",
        done: ({ x, r }) => Math.abs(holed(x, r) - 6.5) <= 0.05,
      },
      {
        ask: "Drill the biggest hole, and leave the centroid in the middle.",
        hint: "Around which point can you take material away, so that neither side gets lighter than the other?",
        done: ({ x, r }) => r > 2.95 && Math.abs(holed(x, r) - 6) < 0.01,
      },
      {
        ask: "Bring the centroid to 5.5 cm or less, with the smallest hole that can do it.",
        hint: "A long arm helps a small area. So put the hole as far to the right as you can.",
        done: ({ x, r }) => holed(x, r) <= 5.5 && r < 2.35,
      },
    ],
    show: ({ x, r }) => {
      const c = holed(x, r);
      const at = (cm: number) => 110 + cm * 38;
      return {
        label: `A plate of 12 by 8 centimetres with a hole. The middle of the hole is ${x} centimetres from the left, and its radius is ${r}. The centroid is ${c.toFixed(2)} centimetres from the left.`,
        draw: [
          path("M110 48H566V352H110z"),
          circle(at(x), 200, r * 38, []),
          line(at(6), 36, at(6), 352, { dashed: true, tone: "soft" }),
          text(at(6), 16, "middle", { tone: "soft" }),
          dot(at(c), 200, { tone: "action" }),
          path(`M${at(c).toFixed(1)} 354l-22 36h44z`, { tone: "action" }),
          line(110, 390, 566, 390),
        ],
        read: [
          ["Area", `${(96 - Math.PI * r * r).toFixed(1)} cm²`],
          ["Centroid, from the left", `${c.toFixed(2)} cm`],
        ],
      };
    },
  },
  "area-inertia": {
    knobs: [
      {
        id: "b",
        name: "Width b",
        unit: "cm",
        from: 2,
        to: 12,
        step: 0.5,
        start: 12,
      },
      {
        id: "h",
        name: "Height h",
        unit: "cm",
        from: 2,
        to: 18,
        step: 0.5,
        start: 3,
      },
    ],
    goals: [
      {
        ask: "Leave the width at 12 cm. Make $I_x$ eight times as big.",
        hint: "The height counts with its cube, and $8 = 2^3$.",
        done: ({ b, h }) => b === 12 && h === 6,
      },
      {
        ask: "Now use no more than 36 cm² of material, as at the start, and get $I_x$ above 800 cm⁴.",
        hint: "Material far from the axis works best. Go high and thin.",
        done: ({ b, h }) => b * h <= 36 && inertia(b, h) >= 800,
      },
      {
        ask: "With 36 cm², find the shape that is equally stiff about both axes.",
        hint: "$bh^3 = hb^3$. Which rectangle has this?",
        done: ({ b, h }) => b * h === 36 && b === h,
      },
    ],
    show: ({ b, h }) => {
      const i = inertia(b, h);
      const [w, tall] = [b * 8, h * 8];
      const sag = Math.min(120, (80 * 27) / i);
      return {
        label: `A rectangular section, ${b} centimetres wide and ${h} high, with the x axis through its middle. Beside it, a beam with this section bends under a load.`,
        draw: [
          shape([
            [200 - w, 190 - tall],
            [200 + w, 190 - tall],
            [200 + w, 190 + tall],
            [200 - w, 190 + tall],
          ]),
          line(200 - w - 20, 190, 200 + w + 26, 190, { dashed: true }),
          text(200 + w + 42, 190, "x"),
          span(200 - w, 214 + tall, 200 + w, 214 + tall, String(b)),
          text(200, 166 - tall, `h = ${h}`),
          pin(440, 200),
          roller(640, 200),
          path(`M440 200Q540 ${(200 + sag * 2).toFixed(1)} 640 200`, {
            tone: "action",
          }),
          arrow(540, 90, 540, 194 + sag),
          text(540, 64, "load"),
        ],
        read: [
          ["Area", `${tidy(b * h)} cm²`],
          ["About x", `${tidy(i)} cm⁴`],
          ["About y", `${tidy(inertia(h, b))} cm⁴`],
        ],
      };
    },
  },
  "mass-inertia": {
    knobs: [
      {
        id: "mass",
        name: "Each weight",
        unit: "kg",
        from: 1,
        to: 6,
        step: 0.5,
        start: 2,
      },
      {
        id: "r",
        name: "Distance r",
        unit: "m",
        from: 0.1,
        to: 0.5,
        step: 0.05,
        start: 0.2,
      },
    ],
    goals: [
      {
        ask: "Make the moment of inertia four times as big, and leave the weights at 2 kg.",
        hint: "The distance is squared. So what gives four?",
        done: ({ mass, r }) => mass === 2 && Math.abs(r - 0.4) < 0.001,
      },
      {
        ask: "Reach 0.5 kg·m² with the lightest weights.",
        hint: "Put them as far out as you can. Then $m = I/(2r^2)$.",
        done: ({ mass, r }) => mass <= 1 && spinning(mass, r) >= 0.495,
      },
      {
        ask: "Use weights of 4 kg or more. The motor with 2 N·m has to reach at least 20 rad/s².",
        hint: "$\\alpha = M/I$, so I may be 0.1 kg·m² at most.",
        done: ({ mass, r }) => mass >= 4 && 2 / spinning(mass, r) >= 20,
      },
    ],
    show: ({ mass, r }) => {
      const i = spinning(mass, r);
      const side = 9 + mass * 3;
      const out = r * 480;
      const weight = (x: number) =>
        path(
          `M${(x - side).toFixed(1)} ${200 - side}h${2 * side}v${2 * side}h${-2 * side}z`,
          { tone: "action" },
        );
      return {
        label: `A rod that turns around an upright axis in its middle, with two weights of ${mass} kilograms. Each is ${tidy(r, 2)} metres from the axis.`,
        draw: [
          line(340, 70, 340, 330, { dashed: true }),
          path("M74 195H606V205H74z"),
          weight(340 - out),
          weight(340 + out),
          span(340, 262, 340 + out, 262, "r"),
          path("M296 96A44 13 0 0 0 384 96M368 92L384 96L376 110"),
          text(410, 84, "2 N·m", { at: "start" }),
        ],
        read: [
          ["Moment of inertia", `${tidy(i, 3)} kg·m²`],
          ["Angular acceleration", `${tidy(2 / i)} rad/s²`],
        ],
      };
    },
  },
};
