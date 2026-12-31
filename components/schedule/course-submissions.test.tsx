// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  deleteSubmissionAction,
  restoreLabReportAction,
  saveSubmissionAction,
} from "@/lib/schedule/actions";
import { choose } from "@/test/choose";
import type { Submission } from "@/lib/schedule/types";
import { MOST_PDF_BYTES } from "@/lib/submissions/words";
import { markSubmittedAction } from "@/lib/submissions/mark-action";
import CourseSubmissions from "./course-submissions";

const refresh = vi.hoisted(() => vi.fn());
const address = vi.hoisted(() => ({ query: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
  useSearchParams: () => new URLSearchParams(address.query),
}));
vi.mock("@/lib/submissions/mark-action", () => ({
  markSubmittedAction: vi.fn(),
}));
vi.mock("@/lib/schedule/actions", () => ({
  deleteSubmissionAction: vi.fn(),
  restoreLabReportAction: vi.fn(),
  saveSubmissionAction: vi.fn(),
}));
const send = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", send);
  send.mockImplementation(async () => Response.json({ ok: true }));
  vi.mocked(deleteSubmissionAction).mockResolvedValue({ ok: true });
  vi.mocked(saveSubmissionAction).mockResolvedValue({
    ok: true,
    data: { id: "new", version: 1 },
  });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const editor = { courseId: "course", semesterId: "semester", seriesCode: "24" };
const now = Date.parse("2027-01-04T12:00:00+06:00");
const one: Submission = {
  id: "one",
  key: "one",
  courseId: "course",
  kind: "assignment",
  title: "Motor sizing",
  details: "Hand it in on paper.",
  dueDate: "2027-01-05",
  dueTime: "17:00",
  files: [{ id: "f1", name: "Task.pdf", bytes: 300_000 }],
  version: 2,
};
const old = {
  ...one,
  id: "old",
  key: "old",
  title: "First task",
  dueDate: "2027-01-02",
};
const show = (
  submissions: Submission[],
  runs = false,
  type: "theory" | "lab" = "theory",
) => (
  <CourseSubmissions
    submissions={submissions}
    type={type}
    weeks={["2026-12-26", "2027-01-02", "2027-01-16"]}
    classes={[
      { date: "2027-01-05", firstPeriod: 1, periodCount: 3, name: "MTE 2206" },
      { date: "2027-01-05", firstPeriod: 4, periodCount: 1, name: "MTE 2205" },
    ]}
    editor={runs ? editor : undefined}
    now={now}
  />
);
const pdf = (name: string, size = 10) =>
  new File(["x".repeat(size)], name, { type: "application/pdf" });

it("shows students what is due with its PDFs, and folds what is over", () => {
  render(show([old, one]));
  const item = screen.getByRole("heading", { name: one.title }).closest("li")!;
  expect(item.textContent).toMatch(
    /Assignment · Due Tue, 5 Jan 2027, 5:00 PM · Tomorrow/,
  );
  expect(
    screen.getAllByRole("link", { name: /Task.pdf/ })[0].getAttribute("href"),
  ).toBe("/api/submissions/files/f1");
  expect(screen.getByText("1 deadline is over")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Add|Edit|Delete/ })).toBeNull();
});

it("adds one with a deadline, then sends its PDFs in order", async () => {
  const user = userEvent.setup();
  render(show([], true, "lab"));
  await user.click(screen.getByRole("button", { name: "Add submission" }));
  await user.type(screen.getByLabelText("Title"), "Report 1");
  await user.type(screen.getByLabelText("Date"), "2027-01-10");
  await user.upload(screen.getByLabelText("Choose PDFs"), [
    pdf("a.pdf"),
    pdf("large.pdf", MOST_PDF_BYTES + 1),
    pdf("b.pdf"),
  ]);
  expect(screen.getByRole("alert").textContent).toMatch(/large.pdf is over/);
  await user.click(screen.getByRole("button", { name: "Save submission" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(saveSubmissionAction).toHaveBeenCalledWith({
    ...editor,
    kind: "report",
    title: "Report 1",
    details: "",
    dueDate: "2027-01-10",
    dueTime: "23:59",
    removeFiles: [],
  });
  expect(
    send.mock.calls.map(([, { body }]) => {
      const form = body as FormData;
      return [form.get("submission"), (form.get("file") as File).name];
    }),
  ).toEqual([
    ["new", "a.pdf"],
    ["new", "b.pdf"],
  ]);
});

it("takes the deadline from a teaching week and a day, or from a date", async () => {
  const user = userEvent.setup();
  render(show([], true));
  await user.click(screen.getByRole("button", { name: "Add submission" }));
  const week = screen.getByRole("combobox", { name: "Week" });
  const day = screen.getByRole("combobox", { name: "Day" });
  const date = screen.getByLabelText<HTMLInputElement>("Date");
  await choose(week, "Week 2 · 2 Jan");
  expect(week.textContent).toBe("Week 2 · 2 Jan");
  expect(date.value).toBe("");
  await choose(day, "Tuesday");
  expect(date.value).toBe("2027-01-05");
  // The vacation before week 3 is left out.
  await choose(week, "Week 3 · 16 Jan");
  expect(date.value).toBe("2027-01-19");
  await choose(day, "Friday");
  expect(date.value).toBe("2027-01-22");

  await user.clear(date);
  expect(week.textContent).toBe("Choose a week");
  await user.type(date, "2026-12-27");
  expect(week.textContent).toBe("Week 1 · 26 Dec");
  expect(day.textContent).toBe("Sunday");
  // A day in the vacation has no week, and its day can still change.
  await user.clear(date);
  await user.type(date, "2027-01-10");
  expect(week.textContent).toBe("Not a teaching week");
  await choose(day, "Monday");
  expect(date.value).toBe("2027-01-11");

  await user.type(screen.getByLabelText("Title"), "Task");
  await user.click(screen.getByRole("button", { name: "Save submission" }));
  await waitFor(() =>
    expect(saveSubmissionAction).toHaveBeenCalledWith(
      expect.objectContaining({ dueDate: "2027-01-11" }),
    ),
  );
});

it("tries only the PDFs again that failed, without a second submission", async () => {
  const user = userEvent.setup();
  send.mockImplementationOnce(async () => Response.json({ ok: true }));
  let refuse = () => {};
  send.mockImplementationOnce(
    () =>
      new Promise((answer) => {
        refuse = () =>
          answer(
            Response.json({ error: "There is no room." }, { status: 409 }),
          );
      }),
  );
  render(show([], true));
  await user.click(screen.getByRole("button", { name: "Add submission" }));
  await user.type(screen.getByLabelText("Title"), "Task");
  await user.type(screen.getByLabelText("Date"), "2027-01-10");
  await user.upload(screen.getByLabelText("Choose PDFs"), [
    pdf("a.pdf"),
    pdf("b.pdf"),
  ]);
  const save = screen.getByRole("button", { name: "Save submission" });
  await user.click(save);
  await screen.findByRole("button", { name: "Adding PDF 2 of 2…" });
  const bar = screen.getByRole("progressbar", { name: "PDFs added" });
  expect(bar.getAttribute("aria-valuenow")).toBe("1");
  refuse();
  expect(
    await screen.findByText(/is saved, but b.pdf is not. There is no room./),
  ).toBeTruthy();
  expect(screen.queryByRole("progressbar")).toBeNull();
  expect(refresh).toHaveBeenCalled();
  await user.click(save);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(saveSubmissionAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ id: "new", version: 1 }),
  );
  expect(send).toHaveBeenCalledTimes(3);
});

it("changes one, takes a PDF away, and deletes it after asking", async () => {
  const user = userEvent.setup();
  render(show([one], true));
  await user.click(screen.getByRole("button", { name: "Edit Motor sizing" }));
  expect(screen.getByRole("combobox", { name: "Week" }).textContent).toBe(
    "Week 2 · 2 Jan",
  );
  await user.click(screen.getByRole("button", { name: "Remove Task.pdf" }));
  await user.click(screen.getByRole("button", { name: "Save submission" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(saveSubmissionAction).toHaveBeenCalledWith(
    expect.objectContaining({
      id: "one",
      version: 2,
      dueTime: "17:00",
      removeFiles: ["f1"],
    }),
  );
  await user.click(screen.getByRole("button", { name: "Delete Motor sizing" }));
  expect(deleteSubmissionAction).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Delete submission" }));
  await waitFor(() =>
    expect(deleteSubmissionAction).toHaveBeenCalledWith({
      ...editor,
      id: "one",
    }),
  );
});

it("unfolds the deadlines that are over for a link to one of them", () => {
  const folded = () => !document.querySelector("details")!.open;
  render(show([one, old]));
  expect(folded()).toBe(true);
  cleanup();
  address.query = "submission=old";
  render(show([one, old]));
  address.query = "";
  expect(folded()).toBe(false);
});

it("takes the time from a period, and says what class is in it", async () => {
  const user = userEvent.setup();
  render(show([], true));
  await user.click(screen.getByRole("button", { name: "Add submission" }));
  const period = screen.getByRole<HTMLButtonElement>("combobox", {
    name: "Period",
  });
  const time = screen.getByLabelText<HTMLInputElement>("Time");
  expect(period.disabled).toBe(true);
  await user.type(screen.getByLabelText("Date"), "2027-01-05");
  expect(period.textContent).toBe("Not at the start of a period");
  await choose(period, "P2, 8:50 AM · MTE 2206");
  expect(time.value).toBe("08:50");
  await choose(period, "P4, 10:50 AM · MTE 2205");
  expect(time.value).toBe("10:50");
  // Another day has other classes, and the clock can still say any time.
  await user.clear(screen.getByLabelText("Date"));
  await user.type(screen.getByLabelText("Date"), "2027-01-06");
  expect(period.textContent).toBe("P4, 10:50 AM · No class");
  await user.clear(time);
  await user.type(time, "17:00");
  expect(period.textContent).toBe("Not at the start of a period");
});

const report: Submission = {
  key: "weekly:m:2027-01-02/2027-01-02/first",
  courseId: "course",
  kind: "report",
  title: "Exp 1 Report",
  details: null,
  files: [],
  dueDate: "2027-01-09",
  dueTime: "08:00",
  lab: "weekly:m:2027-01-02/2027-01-02",
  labGroup: "first",
  version: 0,
};

it("changes and deletes the report of a lab that has no row yet", async () => {
  const user = userEvent.setup();
  render(show([report], true, "lab"));
  const { lab, labGroup } = report;
  expect(screen.getByText(/Lab report · 1st 30 · Due/)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Edit Exp 1 Report" }));
  await user.click(screen.getByRole("button", { name: "Save submission" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  const sent = vi.mocked(saveSubmissionAction).mock.lastCall![0];
  expect(sent).toMatchObject({ report: { lab, labGroup }, dueTime: "08:00" });
  expect(sent.id).toBeUndefined();

  await user.click(screen.getByRole("button", { name: "Delete Exp 1 Report" }));
  await user.click(screen.getByRole("button", { name: "Delete submission" }));
  await waitFor(() =>
    expect(deleteSubmissionAction).toHaveBeenCalledWith({
      ...editor,
      report: { lab, labGroup },
    }),
  );
});

it("lets an editor restore a removed default alongside future reports", async () => {
  const user = userEvent.setup();
  vi.mocked(restoreLabReportAction).mockResolvedValueOnce({ ok: true });
  const reports = {
    upcoming: [report],
    removed: [
      { ...report, id: "removed", key: "other", title: "Exp 2 Report" },
    ],
  };
  render(
    <CourseSubmissions
      submissions={[]}
      type="lab"
      editor={editor}
      now={now}
      reports={reports}
    />,
  );
  await user.click(screen.getByText("Manage automatic lab reports"));
  expect(
    screen.getByRole("button", { name: "Delete Exp 1 Report" }),
  ).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: /Restore Exp 2 Report/ }),
  );
  expect(restoreLabReportAction).toHaveBeenCalledWith({
    ...editor,
    id: "removed",
  });
  await waitFor(() => expect(refresh).toHaveBeenCalled());
});

it("lets a student say that they handed it in", async () => {
  const user = userEvent.setup();
  const mark = {
    semesterId: "semester",
    courseId: "course",
    item: "one",
    submitted: false,
  };
  vi.mocked(markSubmittedAction).mockResolvedValueOnce({ ok: true });
  render(show([{ ...one, mark }]));
  expect(screen.getByRole("status").textContent).toBe("Not submitted yet");
  await user.click(
    screen.getByRole("button", { name: "Mark Motor sizing as submitted" }),
  );
  expect(markSubmittedAction).toHaveBeenCalledWith({
    ...mark,
    submitted: true,
  });
  expect(screen.getByRole("status").textContent).toBe("You submitted it");
  // The mark goes back when it could not be saved.
  vi.mocked(markSubmittedAction).mockResolvedValueOnce({
    ok: false,
    error: "This semester is not open.",
  });
  await user.click(
    screen.getByRole("button", { name: "Mark Motor sizing as not submitted" }),
  );
  expect((await screen.findByRole("alert")).textContent).toMatch(/not open/);
});
