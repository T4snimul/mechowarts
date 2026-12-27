import { BOTTOM, TOP, WORLD, x, y } from "./projection";

/** Where everyone set out from: RUET, Rajshahi. */
export const RUET = { x: x(88.628), y: y(24.364) };

export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
/** What the map shows: the point in its middle, and pixels for each unit. */
export type View = Point & { k: number };
export type Spot = Point & {
  key: string;
  city: string;
  country: string;
  people: { id: string; name: string; image: string | null }[];
};

const CLOSEST = 1.2;
/** Close enough to see all of Bangladesh, and not only one town. */
const FIRST_CLOSEST = 0.36;
/** A pin with its name takes about this much room. */
const PIN = { width: 84, height: 66 };
/** The buttons at the top right of the map: a row on phones, else a column. */
const BUTTONS = 48;
/** Moves the pins down a little, to stay below that row. */
const DOWN = 12;

const between = (low: number, value: number, high: number) =>
  Math.min(high, Math.max(low, value));

/** Keeps the view on the world. */
export function clampView(view: View, size: Size): View {
  const tall = BOTTOM - TOP;
  const k = between(
    Math.min(size.width / WORLD, size.height / tall),
    view.k,
    CLOSEST,
  );
  const middle = (at: number, from: number, length: number, box: number) => {
    const half = box / k / 2;
    return half * 2 >= length
      ? from + length / 2
      : between(from + half, at, from + length - half);
  };
  return {
    k,
    x: middle(view.x, 0, WORLD, size.width),
    y: middle(view.y, TOP, tall, size.height),
  };
}

/** The closest view that has all of these points, with room for their pins. */
export function fitView(points: Point[], size: Size, most = FIRST_CLOSEST) {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const k = Math.min(
    most,
    Math.max(1, size.width - 100 - BUTTONS) / Math.max(1, right - left),
    Math.max(1, size.height - 150) / Math.max(1, bottom - top),
  );
  return clampView(
    {
      k,
      x: (left + right + BUTTONS / k) / 2,
      y: (top + bottom) / 2 - DOWN / k,
    },
    size,
  );
}

/** Zooms so that what is under `at`, in pixels, stays under it. */
export function zoomView(view: View, size: Size, factor: number, at?: Point) {
  const next = clampView({ ...view, k: view.k * factor }, size);
  if (!at) return next;
  const [dx, dy] = [at.x - size.width / 2, at.y - size.height / 2];
  return clampView(
    {
      k: next.k,
      x: view.x + dx / view.k - dx / next.k,
      y: view.y + dy / view.k - dy / next.k,
    },
    size,
  );
}

/** Puts pins that would cover each other together, at the busiest place. */
export function gather(spots: Spot[], k: number) {
  const groups: { at: Point; spots: Spot[]; people: Spot["people"] }[] = [];
  for (const spot of spots.toSorted(
    (a, b) => b.people.length - a.people.length || a.city.localeCompare(b.city),
  )) {
    const near = groups.find(
      ({ at }) =>
        Math.abs(at.x - spot.x) * k < PIN.width &&
        Math.abs(at.y - spot.y) * k < PIN.height,
    );
    if (near) {
      near.spots.push(spot);
      near.people.push(...spot.people);
    } else
      groups.push({
        at: { x: spot.x, y: spot.y },
        spots: [spot],
        people: [...spot.people],
      });
  }
  return groups;
}
