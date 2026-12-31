import { line, path, text, type Draw, type Look } from "@/lib/lessons/draw";

/**
 * Shapes that the lessons of ME 1130 share. Every view of a part is worked out
 * from one model of it in space. So the top, front and side view always agree,
 * and an edge is dashed exactly when something lies in front of it.
 *
 * In the model x runs to the right, y away from whoever looks at the front,
 * and z up.
 */
export type Place = [number, number, number];
export type Point = [number, number];

const EPS = 0.01;
const dot3 = (a: Place, b: Place) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const over = (a: Place, b: Place): Place => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const plus = (a: Place, b: Place, t = 1): Place => [
  a[0] + b[0] * t,
  a[1] + b[1] * t,
  a[2] + b[2] * t,
];
const unit = (a: Place): Place => {
  const long = Math.hypot(...a);
  return [a[0] / long, a[1] / long, a[2] / long];
};

// ---- Bodies ----------------------------------------------------------------

/** Everything on the inner side of each face, and inside the round one. */
export type Body = {
  /** A normal that points out, and how far the face is from the origin. */
  faces: [Place, number][];
  round?: { c: Place; a: Place; r: number };
  /** Taken away from what came before. */
  cut?: boolean;
};
export type Solid = Body[];

export const block = (
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z0: number,
  z1: number,
): Body => ({
  faces: [
    [[-1, 0, 0], -x0],
    [[1, 0, 0], x1],
    [[0, -1, 0], -y0],
    [[0, 1, 0], y1],
    [[0, 0, -1], -z0],
    [[0, 0, 1], z1],
  ],
});

/**
 * A profile without hollows that is pulled along an axis. Along y its points
 * are (x, z), along x they are (y, z), and along z they are (x, y).
 */
export const prism = (
  axis: "x" | "y" | "z",
  points: Point[],
  from: number,
  to: number,
): Body => {
  const put = ([a, b]: Point, c: number): Place =>
    axis === "x" ? [c, a, b] : axis === "y" ? [a, c, b] : [a, b, c];
  const along = put([0, 0], 1);
  const middle = put(
    [
      points.reduce((sum, [a]) => sum + a, 0) / points.length,
      points.reduce((sum, [, b]) => sum + b, 0) / points.length,
    ],
    0,
  );
  return {
    faces: [
      [plus([0, 0, 0], along, -1), -from],
      [along, to],
      ...points.map((point, i): [Place, number] => {
        const a = put(point, 0);
        const b = put(points[(i + 1) % points.length], 0);
        const n = unit(over(plus(b, a, -1), along));
        const d = dot3(n, a);
        return dot3(n, middle) <= d ? [n, d] : [plus([0, 0, 0], n, -1), -d];
      }),
    ],
  };
};

/** A round bar from `c`, along `a`. */
export const rod = (c: Place, a: Place, r: number, long: number): Body => {
  const way = unit(a);
  const d = dot3(way, c);
  return {
    faces: [
      [plus([0, 0, 0], way, -1), -d],
      [way, d + long],
    ],
    round: { c, a: way, r },
  };
};
export const cut = (body: Body): Body => ({ ...body, cut: true });
/** Takes away everything on one side of a plane: that of its normal. */
export const cutOff = (n: Place, d: number): Body => ({
  faces: [[plus([0, 0, 0], unit(n), -1), -d / Math.hypot(...n)]],
  cut: true,
});

const holds = ({ faces, round }: Body, p: Place) => {
  for (const [n, d] of faces) if (dot3(n, p) > d) return false;
  if (!round) return true;
  const way = plus(p, round.c, -1);
  const along = dot3(way, round.a);
  return dot3(way, way) - along * along <= round.r * round.r;
};
const inside = (solid: Solid, p: Place) => {
  let full = false;
  for (const body of solid)
    if (full === !!body.cut && holds(body, p)) full = !body.cut;
  return full;
};

/** Where a ray enters and leaves a body. */
function through(
  { faces, round }: Body,
  p: Place,
  v: Place,
): Point | undefined {
  let from = -1e6;
  let to = 1e6;
  for (const [n, d] of faces) {
    const speed = dot3(n, v);
    const room = d - dot3(n, p);
    if (Math.abs(speed) < 1e-9) {
      if (room < 0) return;
    } else if (speed > 0) to = Math.min(to, room / speed);
    else from = Math.max(from, room / speed);
  }
  if (round) {
    const flat = (q: Place) => plus(q, round.a, -dot3(q, round.a));
    const w = flat(v);
    const o = flat(plus(p, round.c, -1));
    const a = dot3(w, w);
    const c = dot3(o, o) - round.r ** 2;
    if (a < 1e-12) {
      if (c > 0) return;
    } else {
      const b = dot3(o, w);
      const root = b * b - a * c;
      if (root <= 0) return;
      from = Math.max(from, (-b - Math.sqrt(root)) / a);
      to = Math.min(to, (-b + Math.sqrt(root)) / a);
    }
  }
  return to > from ? [from, to] : undefined;
}

/** The parts of a ray that lie in the solid. */
function spans(solid: Solid, p: Place, v: Place): Point[] {
  const all = solid.map((body) => through(body, p, v));
  const stops = [...new Set(all.flatMap((one) => one ?? []))].sort(
    (a, b) => a - b,
  );
  const found: Point[] = [];
  for (let i = 1; i < stops.length; i++) {
    const t = (stops[i - 1] + stops[i]) / 2;
    let full = false;
    all.forEach((one, k) => {
      if (one && one[0] <= t && t <= one[1]) full = !solid[k].cut;
    });
    if (!full) continue;
    const last = found.at(-1);
    if (last && last[1] === stops[i - 1]) last[1] = stops[i];
    else found.push([stops[i - 1], stops[i]]);
  }
  return found;
}

/** Whether nothing stands between this point and an eye far away. */
const open = (solid: Solid, p: Place, v: Place) =>
  solid.every(
    (body) => body.cut || (through(body, p, v)?.[1] ?? 0) < 50 * EPS,
  ) || spans(solid, p, v).every(([, last]) => last < 50 * EPS);

// ---- Edges in space --------------------------------------------------------

type Edge = {
  on: (s: number) => Place;
  from: number;
  to: number;
  step?: number;
};

const RING = Array.from({ length: 48 }, (_, i) => {
  const angle = ((i + 0.31) / 48) * 2 * Math.PI;
  return [Math.cos(angle), Math.sin(angle)];
});

/** Whether the surface bends here. `way` runs along the edge. */
function bends(whole: Solid, p: Place, along: Place) {
  // Only what lies close by can matter.
  const solid = whole.filter(({ faces }) =>
    faces.every(([n, d]) => dot3(n, p) < d + 2 * EPS),
  );
  if (
    solid.every(
      ({ faces, round }) =>
        !round && faces.every(([n, d]) => dot3(n, p) < d - 2 * EPS),
    )
  )
    return false;
  const way = unit(along);
  const side = unit(over(way, Math.abs(way[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0]));
  const other = over(way, side);
  // Each face as a slope across the small ring around p.
  const slopes = solid.map(({ faces }) =>
    faces.map(([n, d]) => [
      dot3(n, side) * EPS,
      dot3(n, other) * EPS,
      d - dot3(n, p),
    ]),
  );
  const fullAt = (c: number, s: number) => {
    let full = false;
    solid.forEach(({ round, cut: away }, i) => {
      if (full === !away) return;
      if (slopes[i].some(([x, y, room]) => x * c + y * s > room)) return;
      const q = round && plus(plus(p, side, EPS * c), other, EPS * s);
      if (q && !holds({ faces: [], round }, q)) return;
      full = !away;
    });
    return full;
  };
  const ring = RING.map(([c, s]) => fullAt(c, s));
  const count = RING.length;
  const turns = ring.filter((one, i) => one !== ring[(i + 1) % count]).length;
  if (!turns) return false;
  if (turns > 2 || ring.some((one, i) => one === ring[(i + 24) % count]))
    return true;
  // It is flat, or bends by less than one step. So find both borders exactly.
  const [first, second] = ring.flatMap((one, i) => {
    if (one === ring[(i + 1) % count]) return [];
    let [a, b] = [i, i + 1].map((k) => ((k + 0.31) / count) * 2 * Math.PI);
    for (let k = 0; k < 9; k++) {
      const half = (a + b) / 2;
      if (fullAt(Math.cos(half), Math.sin(half)) === one) a = half;
      else b = half;
    }
    return [(a + b) / 2];
  });
  return Math.abs(second - first - Math.PI) > 0.005;
}

/** Joins the pieces between the stops that really are edges. */
function pieces(
  solid: Solid,
  on: Edge["on"],
  stops: number[],
  step?: number,
  isEdge?: (p: Place) => boolean,
): Edge[] {
  const sorted = stops.sort((a, b) => a - b);
  const found: Edge[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const [a, b] = [sorted[i - 1], sorted[i]];
    if (b - a < 1e-6) continue;
    const s = (a + b) / 2;
    const p = on(s);
    const real = isEdge
      ? isEdge(p)
      : bends(solid, p, plus(on(s + 1e-4), on(s - 1e-4), -1));
    if (!real) continue;
    const last = found.at(-1);
    if (last && Math.abs(last.to - a) < 1e-6) last.to = b;
    else found.push({ on, from: a, to: b, step });
  }
  return found;
}

/** Each solid is asked for them many times. */
const planesKnown = new WeakMap<Solid, [Place, number][]>();
function planesOf(solid: Solid) {
  const before = planesKnown.get(solid);
  if (before) return before;
  const planes: [Place, number][] = [];
  planesKnown.set(solid, planes);
  for (const { faces } of solid)
    for (const [n, d] of faces)
      if (
        !planes.some(([m, e]) => {
          const same = dot3(n, m);
          return (
            Math.abs(Math.abs(same) - 1) < 1e-9 &&
            Math.abs(d - Math.sign(same) * e) < 1e-6
          );
        })
      )
        planes.push([n, d]);
  return planes;
}
/** Where a straight line meets the planes and the round faces. */
function stopsOn(solid: Solid, p: Place, v: Place) {
  const stops = planesOf(solid).flatMap(([n, d]) => {
    const speed = dot3(n, v);
    return Math.abs(speed) < 1e-9 ? [] : [(d - dot3(n, p)) / speed];
  });
  for (const { round } of solid)
    if (round) stops.push(...(through({ faces: [], round }, p, v) ?? []));
  return stops.filter((s) => Math.abs(s) < 1e5);
}

function edgesOf(solid: Solid): Edge[] {
  const planes = planesOf(solid);
  const found: Edge[] = [];
  planes.forEach(([n, d], i) => {
    for (const [m, e] of planes.slice(i + 1)) {
      const cross = over(n, m);
      const size = dot3(cross, cross);
      if (size < 1e-9) continue;
      const v = unit(cross);
      const p = plus(
        plus([0, 0, 0], over(m, cross), d / size),
        over(cross, n),
        e / size,
      );
      found.push(...pieces(solid, (s) => plus(p, v, s), stopsOn(solid, p, v)));
    }
  });
  for (const { round } of solid) {
    if (!round) continue;
    const { c, a, r } = round;
    const u = unit(over(Math.abs(a[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1], a));
    const w = over(a, u);
    for (const [n, d] of planes) {
      const tilt = dot3(n, a);
      if (Math.abs(tilt) < 1e-9) {
        // It cuts along the bar, in two straight lines.
        const far = d - dot3(n, c);
        if (Math.abs(far) > r - 1e-6) continue;
        const half = Math.sqrt(r * r - far * far);
        for (const side of [1, -1]) {
          const p = plus(plus(c, n, far), over(a, n), side * half);
          found.push(
            ...pieces(solid, (s) => plus(p, a, s), stopsOn(solid, p, a)),
          );
        }
        continue;
      }
      // It cuts across: a circle, or an ellipse when it is tilted.
      const on = (angle: number): Place => {
        const p = plus(plus(c, u, r * Math.cos(angle)), w, r * Math.sin(angle));
        return plus(p, a, (d - dot3(n, p)) / tilt);
      };
      const step = Math.PI / 36;
      const stops = Array.from({ length: 73 }, (_, i) => i * step);
      const [p0, p1, p2] = [on(0), on(Math.PI / 2), on(Math.PI)];
      const mid: Place = plus([0, 0, 0], plus(p0, p2), 0.5);
      for (const [m, e] of planes) {
        const A = dot3(m, plus(p0, mid, -1));
        const B = dot3(m, plus(p1, mid, -1));
        const C = e - dot3(m, mid);
        const long = Math.hypot(A, B);
        if (long < 1e-9 || Math.abs(C) > long) continue;
        for (const way of [1, -1]) {
          const angle = Math.atan2(B, A) + way * Math.acos(C / long);
          stops.push((angle + 4 * Math.PI) % (2 * Math.PI));
        }
      }
      found.push(...pieces(solid, on, stops, step));
    }
  }
  return found;
}
const known = new WeakMap<Solid, Edge[]>();

/** The border of a round face as this eye sees it. */
const limits = (solid: Solid, v: Place): Edge[] =>
  solid.flatMap(({ round }) => {
    if (!round) return [];
    const cross = over(round.a, v);
    if (Math.hypot(...cross) < 1e-6) return [];
    const side = unit(cross);
    return [1, -1].flatMap((way) => {
      const p = plus(round.c, side, way * round.r);
      return pieces(
        solid,
        (s) => plus(p, round.a, s),
        stopsOn(solid, p, round.a),
        undefined,
        (q) =>
          inside(solid, plus(q, side, EPS)) !==
          inside(solid, plus(q, side, -EPS)),
      );
    });
  });

// ---- Eyes ------------------------------------------------------------------

/** Where a place lands on paper (y up), and the way from it to the eye. */
export type Eye = {
  on: (p: Place) => Point;
  to: Place | ((p: Place) => Place);
};

const straight = (right: Place, up: Place, size = 1): Eye => ({
  on: (p) => [dot3(p, right) * size, dot3(p, up) * size],
  to: over(right, up),
});
const eyes = {
  front: straight([1, 0, 0], [0, 0, 1]),
  top: straight([1, 0, 0], [0, 1, 0]),
  right: straight([0, 1, 0], [0, 0, 1]),
  left: straight([0, -1, 0], [0, 0, 1]),
  bottom: straight([1, 0, 0], [0, -1, 0]),
  rear: straight([-1, 0, 0], [0, 0, 1]),
  /** Isometric drawing: edges along the axes keep their full length. */
  iso: straight(unit([1, 1, 0]), unit([-1, 1, 2]), Math.sqrt(1.5)),
} satisfies Record<string, Eye>;

/** The eye walks `turn` degrees to the right and `tilt` degrees up. */
export const turned = (turn: number, tilt: number): Eye => {
  const [t, e] = [(turn * Math.PI) / 180, (tilt * Math.PI) / 180];
  return straight(
    [Math.cos(t), Math.sin(t), 0],
    [-Math.sin(t) * Math.sin(e), Math.cos(t) * Math.sin(e), Math.cos(e)],
  );
};
/**
 * Square onto a face that falls to the right at an angle, and laid beside it
 * on the sheet of the front view. The face lies `d` from the origin, and its
 * picture begins `away` from it.
 */
export const beside = (angle: number, d: number, away: number): Eye => {
  const [c, s] = [
    Math.cos((angle * Math.PI) / 180),
    Math.sin((angle * Math.PI) / 180),
  ];
  return {
    on: ([x, y, z]) => {
      const along = x * c - z * s;
      const off = d + away + y;
      return [along * c + off * s, -along * s + off * c];
    },
    to: [s, 0, c],
  };
};
/** The front keeps its shape. Depths run off at an angle, `size` times as long. */
export const oblique = (angle: number, size: number): Eye => {
  const c = size * Math.cos((angle * Math.PI) / 180);
  const s = size * Math.sin((angle * Math.PI) / 180);
  return { on: ([x, y, z]) => [x + y * c, z + y * s], to: unit([c, -1, s]) };
};
/** An eye at a place that looks straight along y, onto a sheet at y = 0. */
export const eyeAt = (at: Place): Eye => ({
  on: ([x, y, z]) => {
    const near = -at[1] / (y - at[1]);
    return [at[0] + (x - at[0]) * near, at[2] + (z - at[2]) * near];
  },
  to: (p) => unit(plus(at, p, -1)),
});

// ---- What an eye sees ------------------------------------------------------

const near = (a: Point, b: Point, room = 0.02) =>
  Math.abs(a[0] - b[0]) < room && Math.abs(a[1] - b[1]) < room;

type Seen = { seen: Point[][]; hidden: Point[][] };

function look(solid: Solid, eye: Eye, skip?: (p: Place) => boolean): Seen {
  const to = typeof eye.to === "function" ? eye.to : () => eye.to as Place;
  const edges = known.get(solid) ?? edgesOf(solid);
  known.set(solid, edges);
  const all =
    typeof eye.to === "function" ? edges : [...edges, ...limits(solid, eye.to)];
  const straightOnes: { a: Point; b: Point; free: boolean }[] = [];
  const curves: { points: Point[]; free: boolean }[] = [];

  for (const { on, from, to: end, step } of all) {
    const middle = (from + end) / 2;
    if (skip?.(on(middle))) continue;
    const free = (s: number) => {
      const p = on(s);
      const v = to(p);
      const way = plus(on(s + 1e-3), on(s - 1e-3), -1);
      const cross = over(way, v);
      const long = Math.hypot(...cross);
      if (long < 1e-9) return true;
      return [1, -1].some((side) =>
        open(solid, plus(p, cross, (side * EPS) / long), v),
      );
    };
    // Where does something begin to lie in front of it?
    const count = step ? Math.max(8, Math.round((end - from) / step)) : 40;
    const at = (i: number) => from + ((end - from) * (i + 0.47)) / count;
    const runs: { from: number; to: number; free: boolean }[] = [];
    let now = free(at(0));
    let start = from;
    for (let i = 1; i < count; i++) {
      if (free(at(i)) === now) continue;
      let [a, b] = [at(i - 1), at(i)];
      for (let k = 0; k < 14; k++) {
        const half = (a + b) / 2;
        if (free(half) === now) a = half;
        else b = half;
      }
      runs.push({ from: start, to: a, free: now });
      start = a;
      now = !now;
    }
    runs.push({ from: start, to: end, free: now });
    for (const run of runs) {
      const parts = step
        ? Math.max(1, Math.round((run.to - run.from) / step))
        : 1;
      const points = Array.from({ length: parts + 1 }, (_, i) =>
        eye.on(on(run.from + ((run.to - run.from) * i) / parts)),
      );
      // A circle that is seen from its edge is a straight line.
      let [a, b] = [points[0], points[0]];
      let far = 0;
      points.forEach((p, i) => {
        for (let k = i + 1; k < points.length; k++) {
          const q = points[k];
          const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
          if (d > far) [far, a, b] = [d, p, q];
        }
      });
      far = Math.sqrt(far);
      if (far < 0.05) continue;
      const off = points.some(
        (p) =>
          Math.abs(
            (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]),
          ) /
            far >
          0.02,
      );
      if (off) curves.push({ points, free: run.free });
      else straightOnes.push({ a, b, free: run.free });
    }
  }

  const result: Seen = { seen: [], hidden: [] };
  // Straight lines that fall together become one, and what you see wins.
  type Row = { at: (s: number) => Point; free: Point[]; behind: Point[] };
  const rows = new Map<string, Row>();
  for (const { a, b, free } of straightOnes) {
    let angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (angle < -1e-6) angle += Math.PI;
    if (angle > Math.PI - 1e-6) angle -= Math.PI;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const away = a[1] * c - a[0] * s;
    let row = [...rows.entries()].find(([key]) => {
      const [k, d] = key.split(" ").map(Number);
      return Math.abs(k - angle) < 2e-3 && Math.abs(d - away) < 0.03;
    })?.[1];
    if (!row) {
      row = {
        at: (t) => [t * c - away * s, t * s + away * c],
        free: [],
        behind: [],
      };
      rows.set(`${angle} ${away}`, row);
    }
    const ends = [a, b].map(([x, y]) => x * c + y * s).sort((x, y) => x - y);
    row[free ? "free" : "behind"].push(ends as Point);
  }
  const join = (list: Point[]) => {
    const found: Point[] = [];
    for (const [a, b] of list.sort((x, y) => x[0] - y[0])) {
      const last = found.at(-1);
      if (last && a <= last[1] + 0.05) last[1] = Math.max(last[1], b);
      else found.push([a, b]);
    }
    return found;
  };
  for (const { at, free, behind } of rows.values()) {
    const seen = join(free);
    result.seen.push(...seen.map(([a, b]) => [at(a), at(b)]));
    let rest = join(behind);
    for (const [a, b] of seen)
      rest = rest.flatMap(([c, d]): Point[] =>
        d <= a || c >= b
          ? [[c, d]]
          : [
              ...(c < a ? [[c, a] as Point] : []),
              ...(d > b ? [[b, d] as Point] : []),
            ],
      );
    result.hidden.push(
      ...rest.filter(([a, b]) => b - a > 0.3).map(([a, b]) => [at(a), at(b)]),
    );
  }
  // The same for curves, in small steps.
  const done: Point[][] = [];
  const covered = (p: Point) =>
    done.some((points) =>
      points.some((a, i) => {
        const b = points[i + 1];
        if (!b) return false;
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const s = Math.min(
          1,
          Math.max(
            0,
            ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) /
              long ** 2,
          ),
        );
        return near(
          p,
          [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s],
          0.15,
        );
      }),
    );
  for (const free of [true, false])
    for (const curve of curves.filter((one) => one.free === free)) {
      const mine: Point[][] = [];
      curve.points.slice(1).forEach((b, i) => {
        const a = curve.points[i];
        if (covered([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])) return;
        const last = mine.at(-1);
        if (last && near(last.at(-1)!, a)) last.push(b);
        else mine.push([a, b]);
      });
      // The end of a circle can continue at its start.
      if (mine.length > 1 && near(mine.at(-1)!.at(-1)!, mine[0][0]))
        mine[0] = [...mine.pop()!, ...mine[0].slice(1)];
      done.push(...mine);
      result[free ? "seen" : "hidden"].push(...mine);
    }
  return result;
}

// ---- Drawing it ------------------------------------------------------------

const write = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** The circle that all points lie on, if there is one. */
function circleOf(points: Point[]) {
  if (points.length < 7) return;
  const [a, b, c] = [
    points[0],
    points[Math.floor(points.length / 3)],
    points[Math.floor((2 * points.length) / 3)],
  ];
  const d =
    2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  if (Math.abs(d) < 1e-6) return;
  const [p, q, r] = [a, b, c].map(([x, y]) => x * x + y * y);
  const x = (p * (b[1] - c[1]) + q * (c[1] - a[1]) + r * (a[1] - b[1])) / d;
  const y = (p * (c[0] - b[0]) + q * (a[0] - c[0]) + r * (b[0] - a[0])) / d;
  const size = Math.hypot(a[0] - x, a[1] - y);
  return points.every(
    (one) => Math.abs(Math.hypot(one[0] - x, one[1] - y) - size) < 0.08,
  )
    ? { x, y, r: size }
    : undefined;
}

/** A line of points as wide as `2 * half`: an edge that you see. */
export function thick(points: Point[], look?: Look, half = 2.6): Draw {
  const closed = near(points[0], points.at(-1)!, 0.05);
  const round = circleOf(points);
  if (round) {
    const { x, y } = round;
    const [out, inner] = [round.r + half, round.r - half];
    const to = (p: Point, r: number): Point => [
      x + ((p[0] - x) * r) / round.r,
      y + ((p[1] - y) * r) / round.r,
    ];
    if (closed) {
      // The width comes from the rounded radius. Else the halves would bulge.
      const ring = (exact: number, way: 0 | 1) => {
        const r = Number(exact.toFixed(1));
        const w = (2 * r).toFixed(1);
        return `M${write([x - r, y])}a${r} ${r} 0 1 ${way} ${w} 0a${r} ${r} 0 1 ${way} -${w} 0z`;
      };
      return path(ring(out, 1) + ring(inner, 0), { ...look, fill: true });
    }
    const [a, m, b] = [points[0], points[points.length >> 1], points.at(-1)!];
    const way =
      (m[0] - a[0]) * (b[1] - m[1]) - (m[1] - a[1]) * (b[0] - m[0]) > 0 ? 1 : 0;
    const arc = (r: number, w: number, p: Point) =>
      `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${w} ${write(to(p, r))}`;
    return path(
      `M${write(to(a, out))}${arc(out, way, m)}${arc(out, way, b)}L${write(to(b, inner))}${arc(inner, 1 - way, m)}${arc(inner, 1 - way, a)}z`,
      { ...look, fill: true },
    );
  }
  if (points.length === 2) {
    const [[ax, ay], [bx, by]] = points;
    const long = Math.hypot(bx - ax, by - ay) || 1;
    // A little longer at both ends, so that corners are closed.
    const [u, v] = [((bx - ax) / long) * half, ((by - ay) / long) * half];
    return path(
      `M${write([ax - u - v, ay - v + u])}L${write([bx + u - v, by + v + u])}L${write([bx + u + v, by + v - u])}L${write([ax - u + v, ay - v - u])}z`,
      { ...look, fill: true },
    );
  }
  const side = (way: number) =>
    points.map((p, i): Point => {
      const a = points[i - 1] ?? (closed ? points.at(-2)! : p);
      const b = points[i + 1] ?? (closed ? points[1] : p);
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [
        p[0] - ((b[1] - a[1]) / long) * half * way,
        p[1] + ((b[0] - a[0]) / long) * half * way,
      ];
    });
  const [one, two] = [side(1), side(-1).reverse()];
  return path(
    closed
      ? `M${one.map(write).join("L")}zM${two.map(write).join("L")}z`
      : `M${[...one, ...two].map(write).join("L")}z`,
    { ...look, fill: true },
  );
}

/** A thin line through points, such as a hidden edge. */
export function thin(points: Point[], look?: Look): Draw {
  const round = circleOf(points);
  if (!round) return path(`M${points.map(write).join("L")}`, look);
  const [a, m, b] = [points[0], points[points.length >> 1], points.at(-1)!];
  const way =
    (m[0] - a[0]) * (b[1] - m[1]) - (m[1] - a[1]) * (b[0] - m[0]) > 0 ? 1 : 0;
  const arc = `A${round.r.toFixed(1)} ${round.r.toFixed(1)} 0 0 ${way}`;
  return path(`M${write(a)}${arc} ${write(m)}${arc} ${write(b)}`, look);
}

/** Several lessons show the same part, so its views are kept. */
const looks = new WeakMap<Solid, Map<Eye, Seen>>();
function lookOnce(solid: Solid, eye: Eye) {
  const mine = looks.get(solid) ?? new Map<Eye, Seen>();
  looks.set(solid, mine);
  const result = mine.get(eye) ?? look(solid, eye);
  mine.set(eye, result);
  return result;
}

/**
 * A drawing that is made when it is first read. Every page of a lesson loads
 * all lessons, and only its own views have to be worked out.
 */
function later(make: () => Draw): Draw {
  const draw: Draw = [];
  const keep = (value: Draw) =>
    Object.defineProperty(draw, 0, { value, enumerable: true });
  Object.defineProperty(draw, 0, {
    get: () => {
      const made = make();
      keep(made);
      return made;
    },
    enumerable: true,
    configurable: true,
  });
  return draw;
}

type Set = {
  /** Where the origin of the model lands on the sheet. */
  at: Point;
  scale?: number;
  /** The names of what is seen, and of what is hidden. */
  part?: string;
  tone?: Look["tone"];
  only?: boolean;
  hidden?: string | false;
  skip?: (p: Place) => boolean;
  half?: number;
};
/** A view of a part. `at` tells where a place of the model is on the sheet. */
export function view(
  solid: Solid,
  from: keyof typeof eyes | Eye,
  { at, scale = 1, part, tone, only, hidden = part, skip, half }: Set,
) {
  const eye = typeof from === "string" ? eyes[from] : from;
  const put = ([x, y]: Point): Point => [at[0] + x * scale, at[1] - y * scale];
  const all = () => (skip ? look(solid, eye, skip) : lookOnce(solid, eye));
  return {
    at: (x: number, y: number, z: number) => put(eye.on([x, y, z])),
    /** How many hidden lines there are. */
    dashes: () => all().hidden.length,
    draw: later(() => {
      const { seen, hidden: behind } = all();
      return [
        hidden === false
          ? []
          : behind.map((points) =>
              thin(points.map(put), {
                ...(hidden ? { part: hidden } : {}),
                ...(tone ? { tone } : {}),
                ...(only ? { only } : {}),
                dashed: true,
              }),
            ),
        seen.map((points) =>
          thick(
            points.map(put),
            {
              ...(part ? { part } : {}),
              ...(tone ? { tone } : {}),
              ...(only ? { only } : {}),
            },
            half,
          ),
        ),
      ];
    }),
  };
}

/**
 * Where the three views of a part stand. (x, y) is the lower left corner of
 * the front view. In first angle, the others are on the far side.
 */
export const layout = (
  [w, d, h]: Place,
  x: number,
  y: number,
  scale: number,
  gap: number,
  first = false,
): Record<"front" | "top" | "right", { at: Point; scale: number }> => ({
  front: { at: [x, y], scale },
  top: { at: [x, first ? y + gap + d * scale : y - h * scale - gap], scale },
  right: {
    at: [first ? x - gap - d * scale : x + w * scale + gap, y],
    scale,
  },
});

/**
 * Thin lines at 45 degrees on a cut face. The cut runs along two directions
 * of the model, and `put` is the place on the sheet.
 */
export function hatch(
  solid: Solid,
  from: Place,
  [a, b]: [Place, Place],
  size: number,
  put: (x: number, y: number, z: number) => Point,
  gap: number,
  look?: Look,
  way: 1 | -1 = 1,
): Draw {
  const v = unit(plus(a, b, way));
  let d = "";
  for (let s = -size; s < size * 2; s += gap * Math.SQRT2)
    for (const [t0, t1] of spans(solid, plus(from, a, s + 0.013), v)) {
      if (t1 - t0 < 0.5) continue;
      const p = plus(plus(from, a, s + 0.013), v, t0);
      d += `M${write(put(...p))}L${write(put(...plus(p, v, t1 - t0)))}`;
    }
  return path(d || "M0 0", look);
}

// ---- Centre lines, dimensions and signs ------------------------------------

/** Long and short dashes in turn. It begins and ends with a long one. */
export const chainLine = (
  [x1, y1]: Point,
  [x2, y2]: Point,
  look?: Look,
  pattern = [30, 7, 7, 7],
): Draw => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const turn = pattern.reduce((a, b) => a + b, 0);
  const count = Math.max(1, Math.round((long - pattern[0]) / turn));
  const fit = long / (count * turn + pattern[0]);
  let d = "";
  for (let i = 0, s = 0; s < long - 0.5; i++) {
    const end = Math.min(long, s + pattern[i % pattern.length] * fit);
    if (i % 2 === 0)
      d += `M${write([x1 + ((x2 - x1) * s) / long, y1 + ((y2 - y1) * s) / long])}L${write([x1 + ((x2 - x1) * end) / long, y1 + ((y2 - y1) * end) / long])}`;
    s = end;
  }
  return path(d, look);
};
/** The two centre lines of a circle. Their short dashes cross in the middle. */
export const centre = ([x, y]: Point, r: number, look?: Look): Draw => [
  chainLine([x - r, y], [x + r, y], look, [r * 0.8, 6, 8, 6]),
  chainLine([x, y - r], [x, y + r], look, [r * 0.8, 6, 8, 6]),
];

/** A filled arrow head with its tip at a point, three times as long as wide. */
export const tip = ([x, y]: Point, angle: number, look?: Look): Draw => {
  const [c, s] = [
    Math.cos((angle * Math.PI) / 180),
    -Math.sin((angle * Math.PI) / 180),
  ];
  const on = (along: number, side: number) =>
    write([x - c * along - s * side, y - s * along + c * side]);
  return path(`M${write([x, y])}L${on(24, 4.5)}L${on(24, -4.5)}z`, {
    ...look,
    fill: true,
  });
};

type Size = Look & {
  /** Where the two things are that it measures: the thin lines start there. */
  from?: number | [number, number];
  /** Arrows and number stand outside, beyond the end or before the start. */
  out?: true | "other";
  small?: boolean;
};
/** A size from left to right at the height `y`. Its number stands on the line. */
export const across = (
  x1: number,
  x2: number,
  y: number,
  words: string,
  { from, out, small, ...look }: Size = {},
): Draw => [
  (from === undefined ? [] : [from, from].flat().slice(0, 2)).map(
    (start, i) => {
      const way = Math.sign(y - start);
      const x = i ? x2 : x1;
      return line(x, start + way * 8, x, y + way * 9, look);
    },
  ),
  out
    ? [
        line(x1 - 42, y, x1, y, look),
        line(x2, y, x2 + 42, y, look),
        tip([x1, y], 0, look),
        tip([x2, y], 180, look),
        out === true
          ? text(x2 + 52, y, words, { ...look, at: "start", small })
          : text(x1 - 52, y, words, { ...look, at: "end", small }),
      ]
    : [
        line(x1 + 6, y, x2 - 6, y, look),
        tip([x1, y], 180, look),
        tip([x2, y], 0, look),
        text((x1 + x2) / 2, y - 21, words, { ...look, small }),
      ],
];
/** A size from top to bottom. The line is broken for its number. */
export const upright = (
  y1: number,
  y2: number,
  x: number,
  words: string,
  { from, out, small, ...look }: Size = {},
): Draw => {
  const middle = (y1 + y2) / 2;
  return [
    (from === undefined ? [] : [from, from].flat().slice(0, 2)).map(
      (start, i) => {
        const way = Math.sign(x - start);
        const y = i ? y2 : y1;
        return line(start + way * 8, y, x + way * 9, y, look);
      },
    ),
    out
      ? [
          line(x, y1 - 42, x, y1, look),
          line(x, y2, x, y2 + 42, look),
          tip([x, y1], 270, look),
          tip([x, y2], 90, look),
          text(x + 14, out === true ? y1 - 28 : y2 + 28, words, {
            ...look,
            at: "start",
            small,
          }),
        ]
      : [
          line(x, y1 + 6, x, middle - 22, look),
          line(x, middle + 22, x, y2 - 6, look),
          tip([x, y1], 90, look),
          tip([x, y2], 270, look),
          text(x, middle, words, { ...look, small }),
        ],
  ];
};

/**
 * The sign of the projection: a cut cone and its small end. In third angle
 * the end view stands beside the small end, in first angle beside the big one.
 */
export const symbol = (
  x: number,
  y: number,
  first = false,
  look?: Look,
  s = 1,
): Draw => {
  const cone = x + (first ? -76 : 6) * s;
  const ends = x + (first ? 46 : -46) * s;
  const ring = (r: number): Point[] =>
    Array.from({ length: 73 }, (_, i) => [
      ends + r * Math.cos((i * Math.PI) / 36),
      y + r * Math.sin((i * Math.PI) / 36),
    ]);
  return [
    (
      [
        [cone, y - 16 * s],
        [cone + 70 * s, y - 32 * s],
        [cone + 70 * s, y + 32 * s],
        [cone, y + 16 * s],
        [cone, y - 16 * s],
      ] as Point[]
    )
      .slice(1)
      .map((to, i, all) =>
        thick([i ? all[i - 1] : [cone, y - 16 * s], to], look),
      ),
    thick(ring(16 * s), look),
    thick(ring(32 * s), look),
    chainLine([cone - 9 * s, y], [cone + 79 * s, y], look, [22, 6, 6, 6]),
    centre([ends, y], 41 * s, look),
  ];
};

/** The three views of a part, each with its own name, and `hidden` for dashes. */
export function three(
  solid: Solid,
  size: Place,
  {
    x,
    y,
    scale,
    gap,
    first,
    tag = "",
    half,
  }: {
    /** The lower left corner of the front view. */
    x: number;
    y: number;
    scale: number;
    gap: number;
    first?: boolean;
    tag?: string;
    half?: number;
  },
) {
  const places = layout(size, x, y, scale, gap, first);
  const make = (name: "front" | "top" | "right") =>
    view(solid, name, {
      ...places[name],
      half,
      part: name + tag,
      hidden: `${name}${tag} hidden${tag}`,
    });
  const [front, top, right] = [make("front"), make("top"), make("right")];
  return { front, top, right, draw: [front.draw, top.draw, right.draw] };
}

// ---- Letters of single strokes ---------------------------------------------

const bend = (
  x: number,
  y: number,
  rx: number,
  ry: number,
  from: number,
  to: number,
): Point[] =>
  Array.from({ length: 13 }, (_, i) => {
    const angle = ((from + ((to - from) * i) / 12) * Math.PI) / 180;
    return [x + rx * Math.cos(angle), y + ry * Math.sin(angle)];
  });
/** Each stroke of a letter, in a field of 1 by 1 with y up. */
const letters: Record<string, Point[][]> = {
  A: [
    [
      [0, 0],
      [0.5, 1],
    ],
    [
      [0.5, 1],
      [1, 0],
    ],
    [
      [0.18, 0.36],
      [0.82, 0.36],
    ],
  ],
  E: [
    [
      [0, 1],
      [0, 0],
    ],
    [
      [0, 1],
      [1, 1],
    ],
    [
      [0, 0.52],
      [0.8, 0.52],
    ],
    [
      [0, 0],
      [1, 0],
    ],
  ],
  R: [
    [
      [0, 0],
      [0, 1],
    ],
    [[0, 1], ...bend(0.6, 0.75, 0.4, 0.25, 90, -90), [0, 0.5]],
    [
      [0.55, 0.5],
      [1, 0],
    ],
  ],
  T: [
    [
      [0, 1],
      [1, 1],
    ],
    [
      [0.5, 1],
      [0.5, 0],
    ],
  ],
  U: [[[0, 1], ...bend(0.5, 0.3, 0.5, 0.3, 180, 360), [1, 1]]],
  "0": [bend(0.5, 0.5, 0.5, 0.5, 90, 270), bend(0.5, 0.5, 0.5, 0.5, 270, 450)],
  "2": [
    [...bend(0.5, 0.72, 0.5, 0.28, 170, -35), [0, 0]],
    [
      [0, 0],
      [1, 0],
    ],
  ],
  "4": [
    [
      [0.72, 0],
      [0.72, 1],
      [0, 0.3],
    ],
    [
      [0, 0.3],
      [1, 0.3],
    ],
  ],
  "5": [
    [
      [0.95, 1],
      [0.1, 1],
    ],
    [
      [0.1, 1],
      [0.05, 0.56],
    ],
    [[0.05, 0.56], ...bend(0.47, 0.32, 0.5, 0.32, 120, -140)],
  ],
};
/** Words in single strokes from the lower left corner, `h` high and `w` wide. */
export function strokes(
  words: string,
  x: number,
  y: number,
  h: number,
  w: number,
  gap: number,
  {
    turn = 0,
    lean = 90,
    thin: light,
    ...look
  }: Look & { turn?: number; lean?: number; thin?: boolean } = {},
): Draw {
  const [c, s] = [
    Math.cos((turn * Math.PI) / 180),
    Math.sin((turn * Math.PI) / 180),
  ];
  const slant = 1 / Math.tan((lean * Math.PI) / 180);
  return [...words].map((letter, i) =>
    (letters[letter] ?? []).map((points) => {
      const placed = points.map(([a, b]): Point => {
        const across = i * (w + gap) + a * w + b * h * slant;
        const up = b * h;
        return [x + across * c - up * s, y - across * s - up * c];
      });
      return light ? thin(placed, look) : thick(placed, look);
    }),
  );
}

/** Rounds a number that is shown, so that 0.1 + 0.2 stays 0.3. */
export const tidy = (value: number, places = 1) =>
  Number(value.toFixed(places)) + 0;
export const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
export const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
export const tan = (degrees: number) => Math.tan((degrees * Math.PI) / 180);
/** Angles as on paper: counterclockwise from the right. */
export const toward = ([x, y]: Point, angle: number, length: number): Point => [
  x + length * cos(angle),
  y - length * sin(angle),
];
/** The arc that marks an angle, or that a compass draws. */
export const arc = (
  at: Point,
  r: number,
  from: number,
  to: number,
  look?: Look,
): Draw =>
  thin(
    Array.from({ length: 25 }, (_, i) =>
      toward(at, from + ((to - from) * i) / 24, r),
    ),
    look,
  );
export const join = (points: Point[], look?: Look) => thin(points, look);

/**
 * A set square with one of its corners at a point. That corner has `angle`
 * degrees, 30, 45, 60 or 90, and its lower edge runs `long` far at `from`
 * degrees. A negative angle lays it below that edge. At a corner of 90, `far`
 * is how long the other edge is.
 */
export function setSquare(
  at: Point,
  angle: number,
  from: number,
  long: number,
  look?: Look,
  hole = 0.42,
  far = Math.abs(angle) === 90 ? long : long / cos(Math.abs(angle)),
): Draw {
  const corners = [at, toward(at, from, long), toward(at, from + angle, far)];
  // The hole in the middle has edges that keep the same distance.
  const sides = corners.map((a, i) => {
    const b = corners[(i + 1) % 3];
    return Math.hypot(b[0] - a[0], b[1] - a[1]);
  });
  const [ab, bc, ca] = sides;
  const all = ab + bc + ca;
  const mid: Point = [0, 1].map(
    (k) => (bc * corners[0][k] + ca * corners[1][k] + ab * corners[2][k]) / all,
  ) as Point;
  const inner = corners.map(([x, y]): Point => [
    mid[0] + (x - mid[0]) * hole,
    mid[1] + (y - mid[1]) * hole,
  ]);
  return [
    thin([...corners, corners[0]], look),
    thin([...inner, inner[0]], look),
  ];
}

/**
 * An arc of radius `r` that touches two circles, from outside or around them.
 * `centre` is missing when it is too small to reach both.
 */
export function joinCircles(
  c1: Point,
  r1: number,
  c2: Point,
  r2: number,
  r: number,
  around: boolean,
): { centre?: Point; draw: Draw } {
  const [d1, d2] = around ? [r - r1, r - r2] : [r + r1, r + r2];
  const far = c2[0] - c1[0];
  const x = (d1 * d1 - d2 * d2 + far * far) / (2 * far);
  const up = d1 * d1 - x * x;
  // Around them, the arc closes above, so its centre lies below.
  const side = around ? 1 : -1;
  const centre: Point | undefined =
    d1 > 0 && d2 > 0 && up >= -1e-6
      ? [c1[0] + x, c1[1] + side * Math.sqrt(Math.max(0, up))]
      : undefined;
  const angle = (a: Point, b: Point) =>
    (Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / Math.PI;
  const whole = (at: Point, size: number): Point[] =>
    Array.from({ length: 73 }, (_, i) => toward(at, i * 5, size));
  const base: Draw = [
    [c1, c2].map((c, i) => [
      thick(whole(c, i ? r2 : r1), { part: "circles" }),
      thin([toward(c, 180, 9), toward(c, 0, 9)], { part: "circles centre" }),
      thin([toward(c, 90, 9), toward(c, 270, 9)], { part: "circles centre" }),
    ]),
  ];
  if (!centre) return { draw: base };
  const swing = (c: Point, d: number) => {
    const at = angle(c, centre);
    const half = Math.min(60, 1500 / d);
    return arc(c, d, at - half, at + half, { part: "swing" });
  };
  const touch = [c1, c2].map((c, i): Point => {
    const d = i ? d2 : d1;
    const own = (i ? r2 : r1) * (around ? -1 : 1);
    return [
      c[0] + ((centre[0] - c[0]) * own) / (d || 1),
      c[1] + ((centre[1] - c[1]) * own) / (d || 1),
    ];
  });
  let [from, to] = touch.map((t) => angle(centre, t));
  // The short way between the two, below or above the centre.
  if (around) {
    if (from < 0) from += 360;
    if (to > from) to -= 360;
  } else {
    if (from > 0) from -= 360;
    if (to < from) to += 360;
  }
  return {
    centre,
    draw: [
      base,
      swing(c1, d1),
      swing(c2, d2),
      touch.map((t, i) =>
        line(...(around ? t : i ? c2 : c1), ...centre, {
          part: "centre",
          dashed: true,
        }),
      ),
      path(`M${centre[0] - 5} ${centre[1]}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z`, {
        part: "centre",
        fill: true,
      }),
      text(centre[0], centre[1] - 44, "C", {
        part: "centre",
      }),
      thick(
        Array.from({ length: 41 }, (_, i) =>
          toward(centre, from + ((to - from) * i) / 40, r),
        ),
        { part: "arc", tone: "action" },
      ),
    ],
  };
}

/** An eye from the side. It looks to the right, or down. */
export const eyeSign = ([x, y]: Point, look?: Look, down = false): Draw =>
  down
    ? path(
        `M${x - 16} ${y - 14}L${x} ${y + 12}L${x + 16} ${y - 14}M${x - 10} ${y - 4}Q${x} ${y + 6} ${x + 10} ${y - 4}`,
        look,
      )
    : path(
        `M${x - 14} ${y - 16}L${x + 12} ${y}L${x - 14} ${y + 16}M${x - 4} ${y - 10}Q${x + 6} ${y} ${x - 4} ${y + 10}`,
        look,
      );

/** A cutting plane line with thick ends, arrows of the view, and a letter. */
export function cuttingLine(
  points: Point[],
  letter: string,
  look: Look = {},
  up = true,
): Draw {
  const ends = [
    [points[0], points[1]],
    [points.at(-1)!, points.at(-2)!],
  ];
  return [
    points.slice(1).map((to, i) => chainLine(points[i], to, look)),
    // Thick where it turns, too.
    points.slice(1, -1).map((p, i) =>
      [points[i], points[i + 2]].map((other) => {
        const long = Math.hypot(other[0] - p[0], other[1] - p[1]);
        const on = Math.min(16, long / 2) / long;
        return thick(
          [p, [p[0] + (other[0] - p[0]) * on, p[1] + (other[1] - p[1]) * on]],
          look,
        );
      }),
    ),
    ends.map(([p, q]) => {
      const way = Math.sign(q[0] - p[0]);
      const y = p[1] + (up ? -34 : 34);
      return [
        thick([p, [p[0] + way * 22, p[1]]], look),
        line(p[0], p[1], p[0], y + (up ? 6 : -6), look),
        tip([p[0], y], up ? 90 : 270, look),
        letter ? text(p[0] - way * 22, p[1] + (up ? 2 : -2), letter, look) : [],
      ];
    }),
  ];
}

// ---- The bracket of the first lessons --------------------------------------

/** 120 wide, 70 deep and 80 high, with a hole of 30 in its foot. */
export const bracketSize: Place = [120, 70, 80];
export const bracket: Solid = [
  block(0, 120, 0, 70, 0, 30),
  block(0, 50, 0, 70, 30, 80),
  cut(rod([85, 35, -1], [0, 0, 1], 15, 32)),
];
