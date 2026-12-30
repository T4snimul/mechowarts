// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import FocusTimer from "./timer";
import { changeTimer } from "@/lib/focus/actions";
import type { FocusPerson } from "@/lib/focus/data";
import { useFocus } from "@/lib/focus/store";
import { choose } from "@/test/choose";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/lib/focus/actions", () => ({
  changeTimer: vi.fn(),
  addSession: vi.fn(),
  editSession: vi.fn(),
  removeSession: vi.fn(),
}));
vi.mock("@/lib/focus/chime", () => ({ prepareChime: vi.fn() }));
beforeEach(() => {
  localStorage.clear();
  vi.mocked(changeTimer).mockReset();
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  useFocus.setState({
    asOf: 0,
    session: null,
    finished: null,
    endedId: null,
    endedExtra: 0,
    breakEndsAt: null,
    mode: "focus",
    choice: null,
    settings: { breakMinutes: 5, goOn: false, extra: 15, remindEvery: 5 },
  });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const ofPage = {
  roll: "2408020",
  courses: [],
  initial: null,
  sessions: [],
  date: "2026-12-29",
  series: "24",
  people: [],
  serverNow: 1,
};
const timer = (minutes = 50, people: FocusPerson[] = [], serverNow = 1) => (
  <FocusTimer
    {...ofPage}
    today={{
      count: 2,
      minutes,
      lastId: "last",
      lastXp: 25,
      full: minutes >= 120,
    }}
    people={people}
    serverNow={serverNow}
  />
);
const button = (name: string) =>
  screen.queryByRole<HTMLButtonElement>("button", { name });

it("starts at once and is usable as soon as the server answers", async () => {
  const user = userEvent.setup();
  const answer =
    Promise.withResolvers<Awaited<ReturnType<typeof changeTimer>>>();
  vi.mocked(changeTimer).mockReturnValue(answer.promise);
  render(timer());
  await user.click(button("Start focus")!);
  expect(button("Pause")?.disabled).toBe(true);

  const now = Date.now();
  await act(async () =>
    answer.resolve({
      now,
      session: {
        id: "one",
        roll: "2408020",
        courseId: null,
        minutes: 25,
        endsAt: new Date(now + 25 * 60_000),
        pausedMs: null,
        extra: 0,
        open: false,
        manual: false,
      },
    }),
  );
  expect(button("Pause")?.disabled).toBe(false);
});

it("turns the dial to the break once a session is finished", async () => {
  const user = userEvent.setup();
  render(timer());
  expect(screen.getByText("50 min today in 2 sessions.")).toBeTruthy();
  act(() => useFocus.getState().finish("focus"));
  const knob = screen.getByRole("slider", { name: "Break time" });
  expect(knob.getAttribute("aria-valuenow")).toBe("5");
  act(() => knob.focus());
  await user.keyboard("{ArrowDown}{Home}");
  expect(knob.getAttribute("aria-valuenow")).toBe("1");
  await user.keyboard("{End}");
  expect(knob.getAttribute("aria-valuenow")).toBe("60");
  await user.click(button("10 min")!);
  await user.click(button("Start break")!);
  const { breakEndsAt, settings } = useFocus.getState();
  expect(breakEndsAt! - Date.now()).toBeGreaterThan(9.9 * 60_000);
  expect(settings.breakMinutes).toBe(10);
  expect(screen.getByRole("timer").textContent).toMatch(/^(10:00|09:5\d)$/);
  expect(changeTimer).not.toHaveBeenCalled();
  // Then it is time to focus again, for as long as before.
  await user.click(button("End break")!);
  expect(dial()?.getAttribute("aria-valuenow")).toBe("25");
  await user.click(button("Break")!);
  expect(button("Start break")).toBeTruthy();
  await user.click(button("Focus")!);
  expect(button("Start focus")).toBeTruthy();
});

it("goes on after the time is up, when the student set that up", async () => {
  const user = userEvent.setup();
  render(timer());
  await user.click(button("Extra time")!);
  await user.click(screen.getByRole("switch", { name: "Count extra time" }));
  await choose(
    screen.getByRole("combobox", { name: "Stop by itself after" }),
    "20 min",
  );
  await choose(
    screen.getByRole("combobox", { name: "Remind me every" }),
    "2 min",
  );
  await user.keyboard("{Escape}");
  expect(button("Extra time, up to 20 minutes")).toBeTruthy();

  const now = Date.now();
  const session = {
    id: "mine",
    courseId: null,
    minutes: 45,
    extra: 20,
    // The 25 minutes were up three and a half minutes ago.
    endsAt: new Date(now + 16.5 * 60_000),
    pausedMs: null,
    open: false,
  };
  vi.mocked(changeTimer).mockResolvedValueOnce({
    now,
    session: { ...session, roll: "2408020", manual: false },
  });
  await user.click(button("Start focus")!);
  expect(changeTimer).toHaveBeenLastCalledWith(
    "2408020",
    expect.objectContaining({ type: "start", minutes: 25, extra: 20 }),
  );
  await vi.waitFor(() =>
    expect(screen.getByRole("timer").textContent).toMatch(/^\+03:3\d$/),
  );
  expect(screen.getByRole("status").textContent).toBe(
    "Extra time is counted. It stops by itself in 17 min.",
  );
  vi.mocked(changeTimer).mockResolvedValueOnce({
    now: Date.now() + 1,
    session: null,
    counted: 28,
  });
  await user.click(button("Stop")!);
  expect(screen.getByRole("status").textContent).toBe(
    "Stopped. 28 min counted.",
  );
  expect(button("Start break")).toBeTruthy();
});

it("keeps the page still while a finger turns the dial", () => {
  render(timer());
  // Otherwise the phone scrolls instead, and the dial stops after one step.
  expect(fireEvent.touchStart(dial()!)).toBe(false);
});

it("goes back to the last known timer when the change fails", async () => {
  const user = userEvent.setup();
  vi.mocked(changeTimer).mockRejectedValue(new Error("offline"));
  render(timer());
  await user.click(button("Start focus")!);
  expect(button("Start focus")?.disabled).toBe(false);
  expect(screen.getByText(/Couldn’t update the timer/)).toBeTruthy();
});

it("says what a session earned, and when the day is full", () => {
  const { rerender } = render(timer());
  act(() => useFocus.setState({ finished: "focus", endedId: "last" }));
  expect(screen.getByText("Focus complete. You earned 25 XP.")).toBeTruthy();
  rerender(timer(125));
  expect(screen.getByRole("status").textContent).toContain(
    "You have earned all the focus XP for today.",
  );
  // The server has not counted the newest session yet.
  act(() => useFocus.setState({ endedId: "newer" }));
  expect(screen.getByRole("status").textContent).toContain(
    "Your study time has been recorded.",
  );
});

it("keeps the course and length of the last session", async () => {
  const user = userEvent.setup();
  const courses = ["one", "two"].map((id) => ({
    id,
    code: "MTE " + id,
  }));
  const page = (selected?: string) => (
    <FocusTimer
      {...ofPage}
      courses={courses}
      selected={selected}
      today={{ count: 0, minutes: 0, lastId: "", lastXp: 0, full: false }}
    />
  );
  vi.mocked(changeTimer).mockResolvedValue({ now: 2, session: null });
  render(page("two"));
  await user.click(button("50 min")!);
  await user.click(button("Start focus")!);
  expect(changeTimer).toHaveBeenLastCalledWith("2408020", {
    type: "start",
    minutes: 50,
    courseId: "two",
    open: false,
    extra: 0,
  });

  // A reload, without the course in the address.
  cleanup();
  useFocus.setState({ choice: null });
  const { unmount } = render(page());
  expect(button("50 min")?.getAttribute("aria-pressed")).toBe("true");
  expect(
    screen.getByRole("combobox", { name: "Studying for" }).textContent,
  ).toContain("MTE two");

  // The course is not there in a new semester.
  unmount();
  courses.pop();
  render(page());
  expect(
    screen.getByRole("combobox", { name: "Studying for" }).textContent,
  ).toContain("General study");
});

const MINUTE = 60_000;
const person = (name: string, left: number, now: number): FocusPerson => ({
  id: name,
  roll: "2408" + name.length,
  name,
  image: null,
  course: "EEE 2287",
  endsAt: now + left * MINUTE,
});
/** The list beside the dial. Phones open the same one from the faces. */
const beside = () =>
  within(screen.getByRole("complementary", { name: "Study together" }));

it("joins somebody, and says who is there", async () => {
  const user = userEvent.setup();
  const now = Date.now();
  const rafi = person("Rafi", 17.5, now);
  render(
    timer(0, [person("Mim", 3, now), rafi, person("Zarin", 40, now)], now),
  );
  expect(beside().getByText("EEE 2287 · 18 min left")).toBeTruthy();
  // With three minutes left there is nothing to join.
  expect(button("Join Mim")).toBeNull();
  expect(beside().getByText("Nearly done")).toBeTruthy();

  vi.mocked(changeTimer).mockResolvedValue({
    now: now + 1,
    session: {
      id: "mine",
      roll: "2408020",
      courseId: null,
      minutes: 18,
      endsAt: new Date(rafi.endsAt),
      pausedMs: null,
      extra: 0,
      open: true,
      manual: false,
    },
  });
  await user.click(button("Join Rafi")!);
  expect(changeTimer).toHaveBeenCalledExactlyOnceWith("2408020", {
    type: "join",
    id: "Rafi",
    courseId: null,
    extra: 0,
  });
  expect(screen.getByRole("status").textContent).toBe("With Rafi.");
  expect(beside().getByText("With you")).toBeTruthy();
  expect(beside().getByText("Also focusing")).toBeTruthy();
  // One timer at a time.
  expect(screen.queryByRole("button", { name: /^Join/ })).toBeNull();
  // The next one is open too, but a reload brings back their own choice.
  expect(useFocus.getState().choice?.open).toBe(true);
  expect(localStorage.getItem("mechowarts:focus-choice")).toBeNull();
});

it("says when the session to join is already over", async () => {
  const user = userEvent.setup();
  const now = Date.now();
  vi.mocked(changeTimer).mockResolvedValue({ now: now + 1, session: null });
  render(timer(0, [person("Rafi", 10, now)], now));
  await user.click(button("Join Rafi")!);
  expect(screen.getByRole("status").textContent).toContain(
    "That session is over.",
  );
  expect(fetch).toHaveBeenCalledWith("/api/focus");
});

it("is only open to others once the student chose that", async () => {
  const user = userEvent.setup();
  vi.mocked(changeTimer).mockResolvedValue({ now: 2, session: null });
  render(timer());
  expect(beside().getByText(/Only you can see your timer/)).toBeTruthy();
  await choose(
    screen.getByRole("combobox", { name: "Who can join" }),
    "24 Series",
  );
  expect(changeTimer).not.toHaveBeenCalled();
  expect(beside().getByText(/24 Series sees your name/)).toBeTruthy();
  // Phones have no list beside the dial, so the dial leads to it.
  await user.click(button("Invite others")!);
  expect(
    within(screen.getByRole("dialog")).getByText(/24 Series sees your name/),
  ).toBeTruthy();
  await user.keyboard("{Escape}");
  await user.click(button("Start focus")!);
  expect(changeTimer).toHaveBeenLastCalledWith(
    "2408020",
    expect.objectContaining({ type: "start", open: true }),
  );
});

it("opens or closes a timer that runs already", async () => {
  const now = Date.now();
  const session = {
    id: "mine",
    courseId: null,
    minutes: 25,
    endsAt: new Date(now + 20 * MINUTE),
    pausedMs: null,
    extra: 0,
    open: true,
    manual: false,
  };
  useFocus.setState({ asOf: now, session });
  vi.mocked(changeTimer).mockResolvedValue({
    now: now + 1,
    session: { ...session, roll: "2408020", open: false },
  });
  render(timer(0, [], now));
  await choose(
    screen.getByRole("combobox", { name: "Who can join" }),
    "Just me",
  );
  expect(changeTimer).toHaveBeenLastCalledWith("2408020", {
    type: "share",
    id: "mine",
    open: false,
  });
});

const dial = () => screen.queryByRole("slider", { name: "Focus time" });

it("sets any length by turning the dial, past one hour too", async () => {
  vi.mocked(changeTimer).mockResolvedValue({ now: 2, session: null });
  render(timer());
  const knob = dial()!;
  knob.setPointerCapture = vi.fn();
  const minutes = () => knob.getAttribute("aria-valuenow");
  expect(minutes()).toBe("25");
  // The page has no layout here, so the middle of the dial is at 0, 0.
  const at = (mark: number) => {
    const angle = (mark / 60) * 2 * Math.PI;
    return { clientX: 100 * Math.sin(angle), clientY: -100 * Math.cos(angle) };
  };
  // A press on a mark goes there, and the knob then follows the finger.
  fireEvent.pointerDown(knob, at(37));
  expect(minutes()).toBe("37");
  for (const mark of [50, 3, 12]) fireEvent.pointerMove(knob, at(mark));
  expect(minutes()).toBe("72");
  expect(screen.getByRole("timer").textContent).toBe("72:00");
  // It stops at both ends instead of starting over.
  for (const mark of [30, 50, 59, 15]) fireEvent.pointerMove(knob, at(mark));
  expect(minutes()).toBe("120");
  fireEvent.lostPointerCapture(knob);
  fireEvent.pointerMove(knob, at(5));
  expect(minutes()).toBe("120");

  const user = userEvent.setup();
  act(() => knob.focus());
  await user.keyboard("{Home}{ArrowLeft}");
  expect(minutes()).toBe("5");
  await user.keyboard("{PageUp}{ArrowUp}");
  expect(minutes()).toBe("11");
  await user.click(button("Start focus")!);
  expect(changeTimer).toHaveBeenLastCalledWith(
    "2408020",
    expect.objectContaining({ type: "start", minutes: 11 }),
  );
});

it("keeps the time when it is stopped early", async () => {
  const user = userEvent.setup();
  const now = Date.now();
  const session = {
    id: "mine",
    courseId: null,
    minutes: 25,
    endsAt: new Date(now + 13 * MINUTE),
    pausedMs: null,
    extra: 0,
    open: false,
  };
  useFocus.setState({ asOf: now, session });
  vi.mocked(changeTimer).mockResolvedValue({
    now: now + 1,
    session: null,
    counted: 12,
  });
  render(timer(0, [], now));
  // A running timer can't be turned.
  expect(dial()).toBeNull();
  await user.click(button("Stop")!);
  expect(changeTimer).toHaveBeenLastCalledWith("2408020", {
    type: "stop",
    id: "mine",
  });
  expect(screen.getByRole("status").textContent).toBe(
    "Stopped. 12 min counted.",
  );
  expect(dial()).toBeTruthy();
});
