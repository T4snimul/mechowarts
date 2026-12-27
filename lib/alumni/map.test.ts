import { expect, it } from "vitest";
import {
  clampView,
  fitView,
  gather,
  RUET,
  zoomView,
  type Point,
  type Spot,
} from "./map";
import { BOTTOM, TOP, WORLD, x, y } from "./projection";

const size = { width: 640, height: 600 };
const spot = (city: string, lat: number, lng: number, people = 1): Spot => ({
  key: city,
  city,
  country: "",
  x: x(lng),
  y: y(lat),
  people: Array.from({ length: people }, (_, i) => ({
    id: city + i,
    name: city + i,
    image: null,
  })),
});
const dhaka = spot("Dhaka", 23.71, 90.41, 3);
const gazipur = spot("Gazipur", 24, 90.42);
const munich = spot("Munich", 48.14, 11.58);
const melbourne = spot("Melbourne", -37.81, 144.96);
const on = (view: Point & { k: number }, at: Point) => ({
  x: size.width / 2 + (at.x - view.x) * view.k,
  y: size.height / 2 + (at.y - view.y) * view.k,
});

it("puts the world the right way round", () => {
  expect([x(-180), x(0), x(180)]).toEqual([0, WORLD / 2, WORLD]);
  expect(y(0)).toBeCloseTo(WORLD / 2);
  expect(munich.y).toBeLessThan(dhaka.y);
  expect(munich.x).toBeLessThan(dhaka.x);
  // Nothing falls off at the poles.
  expect([y(90), y(-90)]).toEqual([TOP, BOTTOM]);
});

it("opens with room for every pin, and never too close", () => {
  const everyone = [RUET, dhaka, munich, melbourne];
  const view = fitView(everyone, size);
  for (const at of everyone.map((one) => on(view, one))) {
    expect(at.x).toBeGreaterThan(20);
    expect(at.x).toBeLessThan(size.width - 48);
    expect(at.y).toBeGreaterThan(20);
    expect(at.y).toBeLessThan(size.height - 20);
  }
  // One town alone still shows the country around it.
  expect(size.width / fitView([RUET], size).k).toBeGreaterThan(1400);
});

it("stays on the world", () => {
  const far = clampView({ x: -5e5, y: 5e5, k: 0.02 }, size);
  expect(on(far, { x: 0, y: 0 }).x).toBeCloseTo(0);
  expect(on(far, { x: 0, y: BOTTOM }).y).toBeCloseTo(size.height);
  const whole = clampView({ x: 0, y: 0, k: 0 }, size);
  expect(whole.k * WORLD).toBeCloseTo(size.width);
  expect(whole.x).toBe(WORLD / 2);
});

it("zooms into the place under the fingers", () => {
  const view = fitView([RUET, munich], size);
  const at = on(view, dhaka);
  const closer = zoomView(view, size, 3, at);
  expect(closer.k).toBeCloseTo(view.k * 3);
  expect(on(closer, dhaka).x).toBeCloseTo(at.x);
  expect(on(closer, dhaka).y).toBeCloseTo(at.y);
});

it("puts near pins together until there is room for each", () => {
  const spots = [gazipur, munich, dhaka];
  const far = gather(spots, 0.01);
  // The busiest place gives the pin its name.
  expect(far.map((pin) => pin.spots.map(({ city }) => city))).toEqual([
    ["Dhaka", "Gazipur"],
    ["Munich"],
  ]);
  expect(far[0].people).toHaveLength(4);
  expect(gather(spots, 1.2)).toHaveLength(3);
  // Nobody is added twice.
  expect(dhaka.people).toHaveLength(3);
});
