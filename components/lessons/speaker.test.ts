// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const suspend = vi.fn();
class FakeContext {
  state = "suspended";
  resume = async () => void (this.state = "running");
  suspend = async () => {
    suspend();
    this.state = "suspended";
  };
  createOscillator = () => ({
    frequency: {},
    connect: (to: unknown) => to,
    start: () => {},
  });
  createGain = () => ({ gain: {}, connect: () => {} });
}

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("holds the voice until the speaker is awake, and only then", async () => {
  vi.stubGlobal("AudioContext", FakeContext);
  const { letSleep, speak } = await import("./speaker");
  const player = document.createElement("audio");

  await speak(player, 1.25);
  expect(player.play).toHaveBeenCalled();
  expect(player.playbackRate).toBe(0);
  vi.advanceTimersByTime(1000);
  expect(player.playbackRate).toBe(1.25);

  // The next part comes while it is awake.
  await speak(player, 1.25);
  expect(player.playbackRate).toBe(1.25);

  letSleep();
  expect(suspend).toHaveBeenCalled();
  await speak(player, 1);
  expect(player.playbackRate).toBe(0);
  // Choosing a speed meanwhile is not undone.
  player.playbackRate = 1.5;
  vi.advanceTimersByTime(1000);
  expect(player.playbackRate).toBe(1.5);
});

it("plays at once where there is no audio support", async () => {
  vi.stubGlobal("AudioContext", undefined);
  const { speak } = await import("./speaker");
  const player = document.createElement("audio");
  await speak(player, 1.5);
  expect(player.playbackRate).toBe(1.5);
});
