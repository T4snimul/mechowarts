// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { changeTimer } from "@/lib/focus/actions";
import { useFocus, type FocusSession } from "@/lib/focus/store";
import FocusWindow from "./focus-window";

const path = vi.hoisted(() => ({ now: "/dashboard" }));
const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({
  usePathname: () => path.now,
  useRouter: () => ({ refresh }),
}));
vi.mock("@/lib/focus/actions", () => ({ changeTimer: vi.fn() }));
vi.mock("@/lib/focus/chime", () => ({ prepareChime: vi.fn() }));

const session = (): FocusSession & { roll: string; manual: boolean } => ({
  roll: "1",
  id: "one",
  courseId: null,
  minutes: 25,
  endsAt: new Date(Date.now() + 20 * 60_000),
  pausedMs: null,
  extra: 0,
  open: false,
  manual: false,
});
const paused = { ...session(), endsAt: null, pausedMs: 65_000 };
beforeEach(() => {
  path.now = "/dashboard";
  vi.mocked(changeTimer).mockReset();
  localStorage.clear();
  useFocus.setState({
    asOf: 1,
    session: session(),
    guess: null,
    breakEndsAt: null,
    window: { hidden: false },
    endedId: null,
  });
});
afterEach(cleanup);

const page = <FocusWindow roll="1" initial={{ session: null, now: 0 }} />;
const button = (name: RegExp) => screen.getByRole("button", { name });
const box = () => screen.queryByRole("region", { name: "Focus timer" });

it("hides until only the time is left, and remembers it", async () => {
  const user = userEvent.setup();
  const { unmount } = render(page);
  expect((await screen.findByRole("timer")).textContent).toMatch(
    /^(20:00|19:5\d)$/,
  );
  await user.click(button(/Hide the timer/));
  expect(screen.queryByRole("timer")).toBeNull();
  expect(button(/Show the timer/).textContent).toMatch(/^(20:00|19:5\d)$/);

  // The next visit, with an empty store.
  unmount();
  useFocus.setState({ window: { hidden: false } });
  render(page);
  await user.click(await screen.findByRole("button", { name: /Show/ }));
  expect(screen.getByRole("timer")).toBeTruthy();
});

it("starts as its time alone on a phone, until it was opened once", async () => {
  vi.stubGlobal("innerWidth", 375);
  const user = userEvent.setup();
  const { unmount } = render(page);
  await user.click(await screen.findByRole("button", { name: /Show/ }));
  expect(screen.getByRole("timer")).toBeTruthy();
  unmount();
  render(page);
  expect(await screen.findByRole("timer")).toBeTruthy();
  vi.unstubAllGlobals();
});

it("pauses and goes on, and says when it could not", async () => {
  const user = userEvent.setup();
  render(page);
  vi.mocked(changeTimer).mockResolvedValueOnce({ session: paused, now: 2 });
  await user.click(await screen.findByRole("button", { name: /Pause/ }));
  expect(changeTimer).toHaveBeenLastCalledWith("1", {
    type: "pause",
    id: "one",
  });
  expect(screen.getByRole("timer").textContent).toBe("01:05");
  expect(screen.getByText("Paused")).toBeTruthy();

  vi.mocked(changeTimer).mockRejectedValueOnce(Error("offline"));
  await user.click(button(/Resume/));
  expect((await screen.findByRole("alert")).textContent).toMatch(/Try again/);
  expect(button(/Resume/)).toHaveProperty("disabled", false);
});

it("asks before it stops, then shows the time that was counted", async () => {
  const user = userEvent.setup();
  render(page);
  await user.click(await screen.findByRole("button", { name: /Stop the/ }));
  expect(changeTimer).not.toHaveBeenCalled();
  vi.mocked(changeTimer).mockResolvedValueOnce({
    session: null,
    now: 2,
    counted: 5,
  });
  await user.click(button(/^Stop timer$/));
  expect(changeTimer).toHaveBeenLastCalledWith("1", {
    type: "stop",
    id: "one",
  });
  await vi.waitFor(() => expect(box()).toBeNull());
  expect(refresh).toHaveBeenCalledTimes(1);
});

it("counts a break too, which can end early", async () => {
  useFocus.setState({ session: null, breakEndsAt: Date.now() + 300_000 });
  render(page);
  expect(await screen.findByText("Break")).toBeTruthy();
  await userEvent.click(button(/End break/));
  expect(box()).toBeNull();
});

it("counts up in extra time", async () => {
  const late = { minutes: 35, extra: 10 };
  const endsAt = new Date(Date.now() + 7.5 * 60_000);
  useFocus.setState({ session: { ...session(), ...late, endsAt } });
  render(page);
  expect(await screen.findByText("Extra time")).toBeTruthy();
  expect(screen.getByRole("timer").textContent).toMatch(/^\+02:3\d$/);
});

it("moves with the arrow keys and by dragging", async () => {
  render(page);
  const handle = await screen.findByRole("button", { name: /Move the timer/ });
  const right = innerWidth - 300;
  const bottom = innerHeight - 200;
  vi.spyOn(box()!, "getBoundingClientRect").mockReturnValue({
    right,
    bottom,
  } as DOMRect);
  handle.setPointerCapture = vi.fn();
  fireEvent.keyDown(handle, { key: "ArrowUp" });
  expect(useFocus.getState().window.place).toEqual({ right: 300, bottom: 224 });

  fireEvent.pointerDown(handle, { clientX: 500, clientY: 500, button: 0 });
  fireEvent.pointerMove(handle, { clientX: 400, clientY: 450 });
  expect(box()!.style.right).toContain("400px");
  expect(box()!.style.bottom).toContain("250px");
  // It is kept where the screen let it go.
  act(() => void fireEvent.lostPointerCapture(handle));
  expect(useFocus.getState().window.place).toEqual({ right: 300, bottom: 200 });
  expect(localStorage.getItem("mechowarts:focus-window")).toContain("300");
});

it("moves while it is hidden too, and only a press opens it", async () => {
  useFocus.setState({ window: { hidden: true } });
  localStorage.setItem("mechowarts:focus-window", '{"hidden":true}');
  render(page);
  const pill = await screen.findByRole("button", { name: /Show the timer/ });
  vi.spyOn(box()!, "getBoundingClientRect").mockReturnValue({
    right: innerWidth - 300,
    bottom: innerHeight - 200,
  } as DOMRect);
  pill.setPointerCapture = vi.fn();
  const press = (to: number) => {
    fireEvent.pointerDown(pill, { clientX: 500, clientY: 500, button: 0 });
    fireEvent.pointerMove(pill, { clientX: to, clientY: 500 });
    const { right } = box()!.style;
    fireEvent.lostPointerCapture(pill);
    // The browser sends a click after a drag as well.
    fireEvent.click(pill, { detail: 1 });
    return right;
  };
  expect(press(400)).toContain("400px");
  expect(useFocus.getState().window).toEqual({
    hidden: true,
    place: { right: 300, bottom: 200 },
  });
  // A finger never holds quite still.
  press(498);
  expect(useFocus.getState().window.hidden).toBe(false);
});

it("stays away without a timer, and on the page of the timer", async () => {
  path.now = "/dashboard/pomodoro";
  const { rerender } = render(page);
  await act(() => new Promise((done) => setTimeout(done, 20)));
  expect(box()).toBeNull();
  path.now = "/dashboard/theories";
  rerender(<FocusWindow roll="1" initial={{ session: null, now: 0 }} />);
  expect(box()).toBeTruthy();
  act(() => useFocus.setState({ session: null }));
  expect(box()).toBeNull();
});
