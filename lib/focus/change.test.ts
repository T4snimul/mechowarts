// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from "vitest";
import { changeTimer } from "./actions";
import { changeFocus, startWithLesson } from "./change";
import { useFocus } from "./store";

vi.mock("./actions", () => ({ changeTimer: vi.fn() }));
vi.mock("./chime", () => ({ prepareChime: vi.fn() }));

const running = {
  roll: "1",
  id: "one",
  courseId: null,
  minutes: 25,
  endsAt: new Date(Date.now() + 60_000),
  pausedMs: null,
};
const paused = { ...running, endsAt: null, pausedMs: 60_000 };
beforeEach(() => {
  vi.mocked(changeTimer).mockReset();
  vi.mocked(changeTimer).mockResolvedValue({ session: running, now: 2 });
  localStorage.clear();
  useFocus.setState({
    asOf: 1,
    session: null,
    guess: null,
    breakEndsAt: null,
    choice: null,
    endedId: null,
  });
});
const settled = () =>
  vi.waitFor(() => expect(useFocus.getState().guess).toBeNull());

it("shows the new time at once, then what the server says", async () => {
  const done = changeFocus("1", {
    type: "start",
    minutes: 15,
    courseId: "signals",
  });
  expect(useFocus.getState().guess?.session).toMatchObject({
    minutes: 15,
    courseId: "signals",
    pausedMs: null,
  });
  // A second press waits for the first one.
  expect(await changeFocus("1", { type: "pause", id: "one" })).toBeUndefined();
  expect(await done).toEqual({ session: running, now: 2 });
  expect(changeTimer).toHaveBeenCalledTimes(1);
  expect(useFocus.getState()).toMatchObject({ guess: null, session: running });
});

it("goes back to the last time it knew when the server is away", async () => {
  useFocus.setState({ session: running });
  vi.mocked(changeTimer).mockRejectedValue(Error("offline"));
  const done = changeFocus("1", { type: "cancel", id: "one" });
  expect(useFocus.getState().guess).toEqual({ session: null });
  expect(await done).toBeUndefined();
  expect(useFocus.getState()).toMatchObject({ guess: null, session: running });
});

it("starts with a lesson, as long as the last session was", async () => {
  startWithLesson("1", "signals");
  expect(changeTimer).toHaveBeenLastCalledWith("1", {
    type: "start",
    minutes: 25,
    courseId: "signals",
  });
  await settled();

  useFocus.setState({
    session: null,
    breakEndsAt: Date.now() + 60_000,
    choice: { minutes: 50, courseId: "signals" },
  });
  startWithLesson("1", "drives");
  expect(changeTimer).toHaveBeenLastCalledWith("1", {
    type: "start",
    minutes: 50,
    courseId: "drives",
  });
  expect(useFocus.getState().breakEndsAt).toBeNull();
  await settled();
});

it("leaves a running timer alone, and goes on with a paused one", async () => {
  useFocus.setState({ session: running });
  startWithLesson("1", "signals");
  expect(changeTimer).not.toHaveBeenCalled();
  useFocus.setState({ session: paused });
  startWithLesson("1", "signals");
  expect(changeTimer).toHaveBeenCalledExactlyOnceWith("1", {
    type: "resume",
    id: "one",
  });
  await settled();
});
