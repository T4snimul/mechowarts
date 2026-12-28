// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Presence from "./presence";

const beat = vi.fn();

let hidden = false;
beforeEach(() => {
  hidden = false;
  vi.useFakeTimers();
  beat.mockReset().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", beat);
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("reports once a minute, only while the tab is visible", () => {
  const view = render(<Presence />);
  expect(beat).toHaveBeenCalledExactlyOnceWith("/api/presence", {
    method: "POST",
  });
  vi.advanceTimersByTime(60_000);
  expect(beat).toHaveBeenCalledTimes(2);

  hidden = true;
  vi.advanceTimersByTime(180_000);
  expect(beat).toHaveBeenCalledTimes(2);

  hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  document.dispatchEvent(new Event("visibilitychange"));
  expect(beat).toHaveBeenCalledTimes(3);

  view.unmount();
  vi.advanceTimersByTime(120_000);
  expect(beat).toHaveBeenCalledTimes(3);
});

it("keeps reporting after a failed request", async () => {
  beat.mockRejectedValueOnce(new Error("offline"));
  render(<Presence />);
  await vi.advanceTimersByTimeAsync(60_000);
  expect(beat).toHaveBeenCalledTimes(2);
});
