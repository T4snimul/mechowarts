// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { FocusPerson } from "./data";
import { useFocusPeople } from "./use-people";

const MINUTE = 60_000;
const start = Date.parse("2026-12-28T14:00:00Z");
const person = (name: string, minutes: number): FocusPerson => ({
  id: name,
  roll: name,
  name,
  image: null,
  course: null,
  endsAt: start + minutes * MINUTE,
});
const ask = vi.fn();
let hidden = false;
beforeEach(() => {
  hidden = false;
  vi.useFakeTimers({ now: start });
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  ask
    .mockReset()
    .mockImplementation(async () =>
      Response.json({ people: [person("Rafi", 20)], now: Date.now() }),
    );
  vi.stubGlobal("fetch", ask);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const open = (people: FocusPerson[], now = start) =>
  renderHook(() => useFocusPeople(people, now));
const names = (view: ReturnType<typeof open>) =>
  view.result.current.people.map(({ name }) => name);

it("shows who came within twenty seconds, and only on screen", async () => {
  const view = open([person("Mim", 1)]);
  await wait(1000);
  expect(ask).not.toHaveBeenCalled();
  expect(names(view)).toEqual(["Mim"]);
  await wait(20_000);
  expect(ask).toHaveBeenCalledTimes(1);
  expect(names(view)).toEqual(["Rafi"]);
  hidden = true;
  await wait(10 * MINUTE);
  expect(ask).toHaveBeenCalledTimes(1);
});

it("lets go of people whose time is over, also offline", async () => {
  ask.mockRejectedValue(new Error("offline"));
  const view = open([person("Mim", 1), person("Rafi", 20)]);
  await wait(1000);
  expect(names(view)).toEqual(["Mim", "Rafi"]);
  await wait(MINUTE);
  expect(names(view)).toEqual(["Rafi"]);
});

it("asks at once when the page is a copy from a minute ago", async () => {
  open([], start - MINUTE);
  await wait(10);
  expect(ask).toHaveBeenCalledTimes(1);
});
