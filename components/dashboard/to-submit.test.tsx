// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { choose } from "@/test/choose";
import ToSubmit from "./to-submit";
import { utcMilliseconds } from "@/lib/schedule/dates";

const refresh = vi.hoisted(() => vi.fn());
const save = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("@/lib/submissions/mark-action", () => ({ markSubmittedAction: save }));

const now = utcMilliseconds("2026-12-24", "09:00");
const item = (id: string, date: string, time = "10:00") => ({
  id,
  code: "MTE 2205",
  title: id,
  kind: "Assignment due",
  due: "Assignment",
  date,
  time,
  end: "",
  room: "",
  teachers: [],
  href: "/courses/" + id,
  mark: { semesterId: "s", courseId: "c", item: id, status: "todo" as const },
});
const titles = () =>
  screen.getAllByRole("link").map((e) => e.getAttribute("href")!.slice(9));
beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(now);
  refresh.mockClear();
  save.mockReset().mockResolvedValue({ ok: true });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("shows how far off each deadline is, and folds it away once it is over", () => {
  render(
    <ToSubmit
      items={[item("Sizing", "2026-12-24"), item("Gears", "2026-12-25")]}
      serverNow={now}
    />,
  );
  const [first, second] = screen.getAllByRole("link");
  expect(first.textContent).toContain("MTE 2205 · Assignment · Due");
  expect(first.textContent).toContain("In 1 h");
  expect(second.textContent).toContain("Tomorrow");
  expect(screen.queryByText(/past/)).toBeNull();

  act(() => void vi.advanceTimersByTime(61 * 60_000));
  expect(titles()).toEqual(["Gears", "Sizing"]);
  const over = screen.getByText("1 is past its deadline").closest("details")!;
  expect(over.open).toBe(false);
  expect(over.querySelector("a")!.textContent).toContain("Was due");
});

it("starts with the last deadline among those that are over", () => {
  render(
    <ToSubmit
      items={[item("Old", "2026-12-01"), item("New", "2026-12-20")]}
      serverNow={now}
    />,
  );
  expect(titles()).toEqual(["New", "Old"]);
});

it("folds what is after the first three", () => {
  const { container } = render(
    <ToSubmit
      items={["25", "26", "27", "28", "29"].map((day) =>
        item(day, "2026-12-" + day),
      )}
      serverNow={now}
    />,
  );
  const more = container.querySelector("details")!;
  expect(more.open).toBe(false);
  expect(more.querySelector("summary")!.textContent).toBe("2 more");
  expect(more.querySelectorAll("a")).toHaveLength(2);
});

it("keeps finished work visible until handed in and lets it return to To Do", async () => {
  const sizing = item("Sizing", "2026-12-24");
  render(<ToSubmit items={[sizing]} serverNow={now} />);
  vi.useRealTimers();
  const status = screen.getByRole("combobox");
  expect(status.textContent).toBe("To Do");
  await choose(status, "To Submit");
  expect(save).toHaveBeenCalledWith({ ...sizing.mark, status: "ready" });
  expect(status.textContent).toBe("To Submit");
  expect(titles()).toEqual(["Sizing"]);
  await choose(status, "To Do");
  expect(save).toHaveBeenLastCalledWith(sizing.mark);
  expect(status.textContent).toBe("To Do");
});

it("takes one away once it is submitted, and shows it again after an undo", async () => {
  const sizing = item("Sizing", "2026-12-24");
  const both = [sizing, item("Gears", "2026-12-25")];
  const { rerender } = render(<ToSubmit items={both} serverNow={now} />);
  vi.useRealTimers();
  await choose(
    screen.getByRole("combobox", { name: "Status for MTE 2205 Sizing" }),
    "Submitted",
  );
  expect(save).toHaveBeenCalledWith({ ...sizing.mark, status: "submitted" });
  expect(refresh).toHaveBeenCalledTimes(1);
  // Before the page is loaded again, and after.
  expect(titles()).toEqual(["Gears"]);
  rerender(<ToSubmit items={[both[1]]} serverNow={now} />);
  expect(titles()).toEqual(["Gears"]);
  // Undone on the page of the course.
  rerender(<ToSubmit items={both} serverNow={now} />);
  expect(titles()).toEqual(["Sizing", "Gears"]);
});

it("says so when it could not be saved", async () => {
  save.mockResolvedValue({ ok: false, error: "This semester is not open." });
  render(<ToSubmit items={[item("Sizing", "2026-12-24")]} serverNow={now} />);
  vi.useRealTimers();
  await choose(
    screen.getByRole("combobox", { name: "Status for MTE 2205 Sizing" }),
    "Submitted",
  );
  expect(screen.getByRole("alert").textContent).toBe(
    "This semester is not open.",
  );
  expect(titles()).toEqual(["Sizing"]);
  expect(refresh).not.toHaveBeenCalled();
});

it("is not there without anything to hand in", () => {
  const { container } = render(<ToSubmit items={[]} serverNow={now} />);
  expect(container.innerHTML).toBe("");
});
