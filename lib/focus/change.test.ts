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
  extra: 0,
  open: false,
  manual: false,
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
    settings: { breakMinutes: 5, goOn: false, extra: 15, remindEvery: 5 },
  });
});
const settled = () =>
  vi.waitFor(() => expect(useFocus.getState().guess).toBeNull());

it("shows the new time at once, then what the server says", async () => {
  const done = changeFocus("1", {
    type: "start",
    minutes: 15,
    courseId: "signals",
    open: true,
  });
  expect(useFocus.getState().guess?.session).toMatchObject({
    minutes: 15,
    courseId: "signals",
    pausedMs: null,
    open: true,
  });
  // A second press waits for the first one.
  expect(await changeFocus("1", { type: "pause", id: "one" })).toBeUndefined();
  expect(await done).toEqual({ session: running, now: 2 });
  expect(changeTimer).toHaveBeenCalledTimes(1);
  expect(useFocus.getState()).toMatchObject({ guess: null, session: running });
});

it("shows the time that is left of the one it joins", async () => {
  const end = Date.now() + 17.4 * 60_000;
  const action = { type: "join", id: "two", courseId: null } as const;
  const done = changeFocus("1", action, end);
  expect(useFocus.getState().guess?.session).toMatchObject({
    minutes: 18,
    endsAt: new Date(end),
    open: true,
  });
  await done;
  expect(changeTimer).toHaveBeenLastCalledWith("1", action);
});

it("adds the extra time after the end, also when joining", async () => {
  const end = Date.now() + 17.4 * 60_000;
  const done = changeFocus(
    "1",
    { type: "join", id: "two", courseId: null, extra: 10 },
    end,
  );
  expect(useFocus.getState().guess?.session).toMatchObject({
    minutes: 28,
    extra: 10,
    endsAt: new Date(end + 10 * 60_000),
  });
  await done;
  // Stopped before its time is up it leads nowhere, and after it to a break.
  for (const [left, mode] of [
    [11, "focus"],
    [9, "break"],
  ] as const) {
    const endsAt = new Date(Date.now() + left * 60_000);
    useFocus.setState({
      mode: "focus",
      session: { ...running, extra: 10, endsAt },
    });
    const now = Date.now();
    vi.mocked(changeTimer).mockResolvedValue({ session: null, now });
    await changeFocus("1", { type: "stop", id: "one" });
    expect(useFocus.getState().mode).toBe(mode);
  }
});

it("opens a running timer to others without touching its time", async () => {
  useFocus.setState({ session: running });
  const done = changeFocus("1", { type: "share", id: "one", open: true });
  expect(useFocus.getState().guess?.session).toEqual({
    ...running,
    open: true,
  });
  await done;
});

it("goes back to the last time it knew when the server is away", async () => {
  useFocus.setState({ session: running });
  vi.mocked(changeTimer).mockRejectedValue(Error("offline"));
  const done = changeFocus("1", { type: "stop", id: "one" });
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
    open: false,
    extra: 0,
  });
  await settled();

  useFocus.setState({
    session: null,
    breakEndsAt: Date.now() + 60_000,
    choice: { minutes: 50, courseId: "signals", open: true },
  });
  useFocus.getState().set({ goOn: true, extra: 20 });
  startWithLesson("1", "drives");
  expect(changeTimer).toHaveBeenLastCalledWith("1", {
    type: "start",
    minutes: 50,
    courseId: "drives",
    // Others can join a lesson too, once they chose that.
    open: true,
    extra: 20,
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
