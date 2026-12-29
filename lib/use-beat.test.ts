// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useBeat } from "./use-beat";

const MINUTE = 60_000;
let hidden = false;
beforeEach(() => {
  vi.useFakeTimers();
  hidden = false;
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});
const show = (visible: boolean) => {
  hidden = !visible;
  document.dispatchEvent(new Event("visibilitychange", { bubbles: true }));
};
const touch = () => window.dispatchEvent(new Event("pointerdown"));

it("asks while the page is used, and stops when nobody touches it", () => {
  const ask = vi.fn();
  renderHook(() => useBeat(ask, MINUTE));
  expect(ask).not.toHaveBeenCalled();
  vi.advanceTimersByTime(5 * MINUTE);
  expect(ask).toHaveBeenCalledTimes(5);
  vi.advanceTimersByTime(60 * MINUTE);
  expect(ask).toHaveBeenCalledTimes(5);

  // It asks at once when they come back, and then goes on as before.
  touch();
  expect(ask).toHaveBeenCalledTimes(6);
  touch();
  expect(ask).toHaveBeenCalledTimes(6);
  vi.advanceTimersByTime(MINUTE);
  expect(ask).toHaveBeenCalledTimes(7);
});

it("waits while the tab is hidden, and never asks twice for one return", () => {
  const ask = vi.fn();
  renderHook(() => useBeat(ask, MINUTE, { first: true }));
  expect(ask).toHaveBeenCalledTimes(1);
  show(false);
  vi.advanceTimersByTime(30 * MINUTE);
  expect(ask).toHaveBeenCalledTimes(1);
  show(true);
  expect(ask).toHaveBeenCalledTimes(2);
  show(false);
  show(true);
  expect(ask).toHaveBeenCalledTimes(2);
});

it("can go on slowly for a page that is only looked at", () => {
  const ask = vi.fn();
  renderHook(() => useBeat(ask, MINUTE, { idle: 10 * MINUTE }));
  vi.advanceTimersByTime(5 * MINUTE);
  expect(ask).toHaveBeenCalledTimes(5);
  vi.advanceTimersByTime(20 * MINUTE);
  expect(ask).toHaveBeenCalledTimes(7);
});
