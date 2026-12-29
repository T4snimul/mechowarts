// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { readyLesson } from "@/lib/lessons/data";
import { lessons } from "@/lib/lessons/lessons";
import Player from "./player";

vi.mock("server-only", () => ({}));
beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("plays with K, and leaves Ctrl K and the browser's own keys alone", () => {
  render(
    <Player
      lesson={readyLesson(lessons[0], 1)}
      finished={false}
      onFinish={vi.fn()}
    />,
  );
  const stage = screen.getByRole("group", { name: /^Lesson\. Space plays/ });
  const play = vi.mocked(HTMLMediaElement.prototype.play);
  for (const held of [{ ctrlKey: true }, { metaKey: true }])
    expect(fireEvent.keyDown(stage, { key: "k", ...held })).toBe(true);
  expect(fireEvent.keyDown(stage, { key: "ArrowLeft", altKey: true })).toBe(
    true,
  );
  expect(play).not.toHaveBeenCalled();
  expect(fireEvent.keyDown(stage, { key: "k" })).toBe(false);
  expect(play).toHaveBeenCalled();
});
