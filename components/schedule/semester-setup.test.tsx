// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { buildWeekEntries } from "@/lib/schedule/routine";
import ExamActions from "./exam-actions";
import { buildExamView } from "@/lib/schedule/exam";
import TopicTracker from "./topic-tracker";
import {
  deleteSubmissionAction,
  saveSubmissionAction,
  restoreLabReportAction,
  publishSectionAction,
  savePrivateResultAction,
  updateTopicsAction,
} from "@/lib/schedule/actions";
import { choose } from "@/test/choose";
import { forgetEdits, lastEdit, plannedEdits } from "@/test/edits";
import RoutineGrid from "./routine-grid";
import SemesterSetup from "./semester-setup";
import ClassRoutineActions from "./class-routine-actions";
import type { CalendarShown } from "@/lib/schedule/calendar-grid";
import type { SemesterData } from "@/lib/schedule/types";
import { updateCourseAction, addTeacherAction } from "@/lib/schedule/actions";

vi.mock("@/lib/submissions/mark-action", () => ({
  markSubmittedAction: vi.fn(),
}));
vi.mock("@/lib/schedule/attendance-action", () => ({
  recordAttendance: vi.fn(),
}));
const route = vi.hoisted(() => ({ board: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(route),
}));
vi.mock("@/lib/schedule/actions", () => ({
  savePrivateResultAction: vi.fn().mockResolvedValue({ ok: true }),
  saveScheduleAction: vi.fn(),
  deleteSubmissionAction: vi.fn().mockResolvedValue({ ok: true }),
  saveSubmissionAction: vi
    .fn()
    .mockResolvedValue({ ok: true, data: { id: "saved", version: 1 } }),
  restoreLabReportAction: vi.fn().mockResolvedValue({ ok: true }),
  publishSectionAction: vi.fn().mockResolvedValue({ ok: true }),
  updateTopicsAction: vi.fn().mockResolvedValue({ ok: true }),
  updateCourseAction: vi.fn().mockResolvedValue({ ok: true }),
  addTeacherAction: vi.fn().mockResolvedValue({ ok: true }),
}));

afterEach(() => {
  cleanup();
  forgetEdits();
  vi.restoreAllMocks();
});
const shown: CalendarShown = {
  view: "week",
  date: "2026-12-12",
  weekStart: "2026-12-12",
  today: "2026-12-12",
  now: Date.parse("2026-12-12T06:00:00Z"),
  filters: { weekends: false, kind: "", course: "", teacher: "" },
  group: null,
  own: null,
};
const data: SemesterData = {
  semester: {
    id: "semester",
    level: "2-2",
    seriesCode: "24",
    state: "draft",
    version: 2,
    firstTeachingDate: "2026-11-16",
    academicSession: "2024-2025",
    targetTeachingWeeks: 13,
    routinePublishedAt: null,
    testsPublishedAt: null,
    finalsPublishedAt: null,
  },
  courses: [
    {
      id: "course",
      code: "MTE 2205",
      title: "Sensors and Instrumentations",
      type: "theory",
      teachers: [],
      credits: "3.00",
      contact: "3 h/week",
      syllabus: "Sensors",
    },
  ],
  weeklyMeetings: [],
  calendarChanges: [],
  classTests: [],
  finalExams: [],
  results: [],
};
it("keeps setup and semester creation off the routine toolbar", () => {
  render(<ClassRoutineActions data={data} shown={shown} />);
  expect(
    screen
      .getAllByRole("button")
      .map((b) => b.getAttribute("aria-label") ?? b.textContent),
  ).toEqual(["Publish timetable", "Add entry"]);
});
it("saves semester-specific details and reuses a teacher from the directory", async () => {
  const user = userEvent.setup();
  render(
    <SemesterSetup
      timetable="/timetable"
      data={data}
      seriesCode="24"
      directory={[{ name: "FRB", fullName: "Faisal Rahman Badal", version: 1 }]}
      catalog={[]}
      current={null}
      today="2026-11-10"
    />,
  );
  await user.click(screen.getByRole("button", { name: /MTE 2205/ }));
  await user.click(
    screen.getByRole("button", { name: "Edit course & syllabus" }),
  );
  await user.type(screen.getByLabelText("Syllabus"), " and controls");
  await user.click(screen.getByRole("button", { name: "Save course" }));
  expect(updateCourseAction).toHaveBeenCalledWith(
    expect.objectContaining({
      semesterId: "semester",
      courseId: "course",
      seriesCode: "24",
      type: "theory",
      syllabus: "Sensors and controls",
    }),
  );
  await user.type(
    screen.getByLabelText("Assign a teacher"),
    "Faisal Rahman Badal",
  );
  await user.click(screen.getByRole("button", { name: "Assign" }));
  expect(addTeacherAction).toHaveBeenCalledWith(
    expect.objectContaining({ courseId: "course", teacherName: "FRB" }),
  );
});

const editable: SemesterData = {
  ...data,
  courses: [
    {
      ...data.courses[0],
      teachers: [
        { id: "t1", courseId: "course", teacherName: "MMA" },
        { id: "t2", courseId: "course", teacherName: "FRB" },
      ],
    },
  ],
  weeklyMeetings: [
    {
      id: "meeting",
      courseId: "course",
      teacherAssignmentId: "t2",
      secondTeacherAssignmentId: "t1",
      day: "Sun",
      firstPeriod: 6,
      periodCount: 1,
      room: "R-404",
    },
  ],
};
const weekStart = "2026-12-12";
const grid = {
  weekStart,
  today: weekStart,
  entries: buildWeekEntries(weekStart, editable),
};
it("opens the selected weekly meeting on right-click with its existing details", async () => {
  render(<ClassRoutineActions data={editable} shown={shown} />);
  const cell = screen.getByRole("button", {
    name: "Edit class MTE 2205 Sun P6",
  });
  expect(fireEvent.contextMenu(cell)).toBe(false);
  expect(
    await screen.findByRole("dialog", { name: "Edit class" }),
  ).toBeTruthy();
  expect(screen.getByDisplayValue("R-404")).toBeTruthy();
  expect(screen.getByLabelText("Teacher").textContent).toContain("FRB");
  expect(screen.getByLabelText("Second teacher").textContent).toContain("MMA");
  expect(
    screen.getByRole("link", { name: "Open the course" }).getAttribute("href"),
  ).toBe("/dashboard/theories?course=MTE%202205&series=24&level=2-2");
});
it("opens an empty period at the selected day and time", async () => {
  render(<ClassRoutineActions data={editable} shown={shown} />);
  fireEvent.contextMenu(screen.getAllByTitle("Add entry")[8]);
  expect(await screen.findByRole("dialog")).toBeTruthy();
  expect(screen.getByText("Only on Tue, 15 Dec 2026")).toBeTruthy();
  expect(
    screen.getByRole("combobox", { name: "Start period" }).textContent,
  ).toContain("P2");
});
it("leaves the browser context menu alone for read-only grids", () => {
  render(<RoutineGrid {...grid} />);
  expect(screen.queryByRole("button", { name: /Edit/ })).toBeNull();
  expect(screen.getByText("MTE 2205").closest("[draggable=true]")).toBeNull();
  expect(fireEvent.contextMenu(screen.getByText("MTE 2205"))).toBe(true);
});

it("shows an individual entry to a student without editing controls", async () => {
  render(<RoutineGrid {...grid} />);
  fireEvent.click(screen.getByRole("button", { name: /View MTE/ }));
  expect(await screen.findByRole("dialog")).toBeTruthy();
  expect(screen.queryByText("Update entry")).toBeNull();
});
it("switches templates and confirms an exam at the selected period", async () => {
  render(<ClassRoutineActions data={editable} shown={shown} />);
  fireEvent.click(screen.getByRole("button", { name: "Add entry" }));
  fireEvent.mouseDown(screen.getByRole("tab", { name: "Sessional" }));
  expect(
    screen.getByRole("combobox", { name: "Periods" }).textContent,
  ).toContain("3");
  fireEvent.mouseDown(screen.getByRole("tab", { name: "Class test" }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm test" }));
  expect(lastEdit()).toMatchObject({
    type: "saveTest",
    input: { state: "confirmed", confirmedDate: weekStart, periodStart: 1 },
  });
});
it("assigns just one topic in a chapter shared by two teachers", async () => {
  const editor = {
    seriesCode: "24",
    semesterId: "s",
    courseId: "c",
    expectedVersion: 2,
  };
  render(
    <TopicTracker
      chapters={[
        {
          title: "Sensors",
          topics: [
            { key: "motion", text: "Motion" },
            { key: "light", text: "Light" },
          ],
        },
      ]}
      teachers={[
        { id: "first", teacherName: "MMA" },
        { id: "second", teacherName: "FRB" },
      ]}
      progress={[
        { topicKey: "motion", teacherId: "first", status: "Taught" },
        { topicKey: "light", teacherId: "second", status: "Planned" },
      ]}
      editor={editor}
    />,
  );
  expect(screen.getByLabelText("Teacher for Sensors").textContent).toBe(
    "Mixed teachers",
  );
  const picker = screen.getByLabelText("Teacher for Light");
  expect(picker.textContent).toBe("FRB");
  await choose(picker, "MMA");
  expect(updateTopicsAction).toHaveBeenLastCalledWith({
    ...editor,
    keys: ["light"],
    teacherId: "first",
  });
});

it("assigns an entire chapter without overwriting statuses", async () => {
  render(
    <TopicTracker
      chapters={[
        {
          title: "Sensors",
          topics: [
            { key: "a", text: "Motion" },
            { key: "b", text: "Light" },
          ],
        },
      ]}
      teachers={[{ id: "t", teacherName: "MMA" }]}
      progress={[]}
      editor={{
        seriesCode: "24",
        semesterId: "s",
        courseId: "c",
      }}
    />,
  );
  await choose(screen.getByLabelText("Teacher for Sensors"), "MMA");
  expect(updateTopicsAction).toHaveBeenCalledWith({
    seriesCode: "24",
    semesterId: "s",
    courseId: "c",
    keys: ["a", "b"],
    teacherId: "t",
  });
});

it("keeps syllabus previews read only and free of inferred progress", () => {
  render(
    <TopicTracker
      tracked={false}
      chapters={[{ title: "Sensors", topics: [{ key: "a", text: "Motion" }] }]}
      teachers={[]}
      progress={[]}
    />,
  );
  expect(screen.getByText("Motion")).toBeTruthy();
  expect(screen.queryByText("Not started")).toBeNull();
  expect(screen.queryByRole("combobox")).toBeNull();
});

it("shows both weekend days consistently and keeps them read-only", () => {
  const view = render(<RoutineGrid {...grid} weekends onAdd={vi.fn()} />);
  expect(screen.getByText("Thu 17 Dec")).toBeTruthy();
  expect(screen.getByText("Fri 18 Dec")).toBeTruthy();
  expect(screen.getAllByTitle("Add entry")).toHaveLength(45);
  view.rerender(
    <RoutineGrid
      {...grid}
      weeks={[{ week: weekStart, label: "Week 1" }]}
      view="month"
    />,
  );
  expect(screen.queryByText("Fri")).toBeNull();
});
it("lets editors assign selected topics across chapters together", async () => {
  render(
    <TopicTracker
      chapters={[
        {
          title: "One",
          topics: [
            { key: "1", text: "Light" },
            { key: "2", text: "Sound" },
          ],
        },
        { title: "Two", topics: [{ key: "3", text: "Motion" }] },
      ]}
      teachers={[{ id: "t", teacherName: "MMA" }]}
      progress={[]}
      editor={{
        seriesCode: "24",
        semesterId: "s",
        courseId: "c",
      }}
    />,
  );
  fireEvent.click(screen.getByLabelText("Light"));
  fireEvent.click(screen.getByLabelText("Motion"));
  await choose(screen.getByLabelText("Teacher for selection"), "MMA");
  expect(updateTopicsAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ keys: ["1", "3"], teacherId: "t" }),
  );
});

it("saves a dropped class only for that occurrence and preserves both teachers", async () => {
  render(<ClassRoutineActions data={editable} shown={shown} />);
  const dataTransfer = { setData: vi.fn() };
  fireEvent.dragStart(
    screen.getByRole("button", { name: /^Edit class MTE 2205/ }),
    { dataTransfer },
  );
  fireEvent.drop(screen.getAllByTitle("Add entry")[8], { dataTransfer });
  expect(screen.getByText("Only on Tue, 15 Dec 2026")).toBeTruthy();
  expect(
    screen.getByRole("combobox", { name: "Start period" }).textContent,
  ).toContain("P2");
  expect(screen.getByDisplayValue("R-404")).toBeTruthy();
  expect(screen.queryByLabelText("Repeat")).toBeNull();
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Update entry" }));
  expect(lastEdit()).toMatchObject({
    type: "saveDayClass",
    input: {
      originalDate: "2026-12-13",
      targetDate: "2026-12-15",
      weeklyMeetingId: "meeting",
      firstPeriod: 2,
      teacherAssignmentId: "t2",
      secondTeacherAssignmentId: "t1",
    },
  });
  // It is there already, although nothing was sent.
  expect(
    screen.getByRole("button", { name: /Edit class MTE 2205 Tue P2, Moved/ }),
  ).toBeTruthy();
  expect(screen.getByText("1 unsaved change")).toBeTruthy();
});
it("rejects a lab drop spanning a break", () => {
  const onEdit = vi.fn();
  render(
    <RoutineGrid
      {...grid}
      entries={[
        { ...grid.entries[0], kind: "lab", firstPeriod: 4, periodCount: 3 },
      ]}
      onAdd={vi.fn()}
      onEdit={onEdit}
    />,
  );
  fireEvent.dragStart(screen.getByText("MTE 2205"), {
    dataTransfer: { setData: vi.fn() },
  });
  fireEvent.drop(screen.getAllByTitle("Add entry")[8]);
  expect(onEdit).not.toHaveBeenCalled();
});
it("moves a vacation by the grabbed date and saves edits against the original range", async () => {
  const vacations = [{ name: "Break", start: weekStart, end: "2026-12-13" }];
  render(
    <ClassRoutineActions
      data={{ ...editable, semester: { ...editable.semester, vacations } }}
      shown={shown}
    />,
  );
  fireEvent.dragStart(
    screen.getAllByRole("button", { name: "Vacation · Break" })[1],
    { dataTransfer: { setData: vi.fn() } },
  );
  fireEvent.drop(screen.getAllByTitle("Add entry")[3]);
  expect(screen.getByDisplayValue("2026-12-14")).toBeTruthy();
  expect(screen.getByDisplayValue("2026-12-15")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Vacation name"), {
    target: { value: "Winter break" },
  });
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: "Update vacation" }));
  expect(lastEdit()).toMatchObject({
    type: "saveVacation",
    input: {
      originalStart: weekStart,
      name: "Winter break",
      start: "2026-12-14",
      end: "2026-12-15",
    },
  });
});

const examData: SemesterData = {
  ...editable,
  semester: { ...editable.semester, state: "active" },
  classTests: [
    {
      id: "test",
      courseId: "course",
      teacherAssignmentId: "t1",
      slotNumber: 1,
      plannedWeek: null,
      confirmedDate: "2026-12-13",
      periodStart: 1,
      periodCount: 1,
      customStartTime: null,
      customEndTime: null,
      room: "Room 3",
      topics: "Sensors",
      state: "confirmed",
      cancellationNotice: null,
      version: 1,
    },
  ],
  finalExams: [
    {
      id: "exam",
      courseId: "course",
      examDate: "2027-02-23",
      startTime: "09:00",
      endTime: "12:00",
      room: "Hall 1",
      syllabus: "All chapters",
      version: 1,
    },
  ],
};
function exams(admin: boolean, schedule = examData) {
  // The test and the exam are over, so their marks can be added.
  const now = Date.parse("2027-03-01T12:00:00+06:00");
  vi.spyOn(Date, "now").mockReturnValue(now);
  return (
    <ExamActions
      routineData={schedule}
      active
      personal={!admin}
      editorData={admin ? schedule : null}
      view={buildExamView(schedule, now)}
      finalMarks={{ exam: { state: "score", scoreCents: 7250, version: 2 } }}
    />
  );
}
async function openBoard(
  user: ReturnType<typeof userEvent.setup>,
  final: boolean,
  admin = false,
) {
  route.board = final ? "final" : "test";
  render(exams(admin));
  const grid = screen.queryByRole("button", { name: "Show grid" });
  if (grid) await user.click(grid);
}
it("opens a shared class-test list and returns focus to the selected assessment", async () => {
  const user = userEvent.setup();
  route.board = "test";
  render(exams(false));
  const test = screen.getByRole("button", { name: /MTE 2205/ });
  await user.click(test);
  expect(screen.getByLabelText("Score out of 20")).toBeTruthy();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(document.activeElement).toBe(test));
});
it("edits the selected semester exam in place", async () => {
  const user = userEvent.setup();
  await openBoard(user, true, true);
  await user.click(screen.getByTitle(/Semester exam/));
  expect(screen.getByDisplayValue("Hall 1")).toBeTruthy();
  expect((screen.getByLabelText("Start") as HTMLInputElement).value).toBe(
    "09:00",
  );
  expect(screen.queryByLabelText("Syllabus")).toBeNull();
  fireEvent.change(screen.getByLabelText("Start"), {
    target: { value: "14:00" },
  });
  fireEvent.change(screen.getByLabelText("End"), {
    target: { value: "17:00" },
  });
  await user.click(
    screen.getByRole("button", { name: "Update semester exam" }),
  );
  expect(lastEdit()).toMatchObject({
    type: "saveFinal",
    input: {
      id: "exam",
      courseId: "course",
      room: "Hall 1",
      startTime: "14:00",
      endTime: "17:00",
    },
  });
});
it.each([
  ["Semester exams", "final", "exam", "Semester exam marks", "78.5", 2],
  ["Class tests", "test", "test", "Score out of 20", "17", 0],
] as const)(
  "keeps %s private and hides management buttons",
  async (section, kind, assessmentId, label, score, expectedVersion) => {
    const user = userEvent.setup();
    await openBoard(user, kind === "final");
    expect(screen.queryByRole("button", { name: /^Add/ })).toBeNull();
    await user.click(
      within(
        screen.getByRole("region", { name: section + " table" }),
      ).getByRole("button", { name: /MTE 2205/ }),
    );
    if (kind === "final") expect(screen.getByDisplayValue("72.5")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(label), {
      target: { value: score },
    });
    await user.click(screen.getByRole("button", { name: "Save marks" }));
    expect(savePrivateResultAction).toHaveBeenCalledWith({
      kind,
      assessmentId,
      state: "score",
      score,
      expectedVersion,
    });
  },
);
it("keeps the credits and pictures of a class for when it is opened", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  const user = userEvent.setup();
  render(
    <RoutineGrid
      {...grid}
      courseInfo={{ course: { credits: "3.00", photos: {} } }}
    />,
  );
  expect(screen.queryByText("3 cr")).toBeNull();
  expect(document.querySelector('[data-slot="avatar"]')).toBeNull();
  await user.click(screen.getByRole("button", { name: /MTE 2205/ }));
  const dialog = screen.getByRole("dialog");
  expect(within(dialog).getByText("3 cr")).toBeTruthy();
  expect(dialog.querySelectorAll('[data-slot="avatar"]')).toHaveLength(2);
});

it("shows the assigned teacher on the test card and in the student dialog", async () => {
  const user = userEvent.setup();
  await openBoard(user, false);
  const card = within(
    screen.getByRole("region", { name: "Class tests table" }),
  ).getByRole("button", { name: /MTE 2205/ });
  expect(card.querySelector('[data-slot="avatar"]')).toBeTruthy();
  await user.click(card);
  expect(
    screen.getByRole("dialog").querySelector('[data-slot="avatar"]'),
  ).toBeTruthy();
});

it("cancels one class without deleting its weekly meeting", async () => {
  render(<ClassRoutineActions data={editable} shown={shown} />);
  const user = userEvent.setup();
  fireEvent.click(
    screen.getByRole("button", { name: "Edit class MTE 2205 Sun P6" }),
  );
  await user.click(screen.getByRole("button", { name: "Cancel this class" }));
  const question = within(screen.getByRole("alertdialog"));
  expect(question.getByText(/You can bring it back/)).toBeTruthy();
  expect(question.getByRole("button", { name: "Keep it" })).toBeTruthy();
  await user.click(question.getByRole("button", { name: "Cancel this class" }));
  expect(lastEdit()).toMatchObject({
    type: "cancelClass",
    input: { weeklyMeetingId: "meeting", date: "2026-12-13" },
  });
  expect(screen.getByRole("button", { name: /P6, cancelled/ })).toBeTruthy();
});

it("only adds dated classes from Calendar", async () => {
  render(<ClassRoutineActions data={editable} shown={shown} />);
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Add entry" }));
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.queryByLabelText("Repeat")).toBeNull();
  await user.type(dialog.getByLabelText("Room"), "Room 302");
  await user.click(dialog.getByRole("button", { name: "Add entry" }));
  expect(lastEdit()).toMatchObject({
    type: "saveDayClass",
    input: { targetDate: weekStart, room: "Room 302" },
  });
});

const moved: SemesterData = {
  ...editable,
  calendarChanges: [
    {
      id: "change",
      action: "add",
      targetDate: "2026-12-15",
      weekStartDate: null,
      originalDate: "2026-12-13",
      replacesMeetingId: "meeting",
      weeklyMeetingId: null,
      courseId: "course",
      teacherAssignmentId: "t2",
      secondTeacherAssignmentId: "t1",
      day: "Tue",
      firstPeriod: 2,
      periodCount: 1,
      room: "R-404",
    },
  ],
};
it("moves a changed class back, or cancels it", async () => {
  const user = userEvent.setup();
  render(<ClassRoutineActions data={moved} shown={shown} />);
  const open = () =>
    fireEvent.click(
      screen.getByRole("button", { name: /Edit class MTE 2205 Tue P2/ }),
    );
  open();
  await user.click(screen.getByRole("button", { name: "Move it back" }));
  expect(lastEdit()).toMatchObject({
    type: "undoDayChange",
    input: { id: "change" },
  });
  expect(
    screen.getByRole("button", { name: "Edit class MTE 2205 Sun P6" }),
  ).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: "Undo the last change" }),
  );
  open();
  await user.click(screen.getByRole("button", { name: "Cancel this class" }));
  await user.click(
    within(screen.getByRole("alertdialog")).getByRole("button", {
      name: "Cancel this class",
    }),
  );
  expect(lastEdit()).toMatchObject({
    type: "undoDayChange",
    input: { id: "change", cancel: true },
  });
  expect(plannedEdits()).toHaveLength(1);
});

it("moves a class to another week, but not to a Friday", async () => {
  const user = userEvent.setup();
  render(<ClassRoutineActions data={editable} shown={shown} />);
  fireEvent.click(
    screen.getByRole("button", { name: "Edit class MTE 2205 Sun P6" }),
  );
  const day = screen.getByLabelText("Day");
  const save = screen.getByRole("button", { name: "Update entry" });
  fireEvent.change(day, { target: { value: "2026-12-25" } });
  expect(
    screen.getByText("There are no classes on Thursday and Friday."),
  ).toBeTruthy();
  expect((save as HTMLButtonElement).disabled).toBe(true);
  fireEvent.change(day, { target: { value: "2026-12-22" } });
  await user.click(save);
  expect(lastEdit()).toMatchObject({
    type: "saveDayClass",
    input: { originalDate: "2026-12-13", targetDate: "2026-12-22" },
  });
});

it("forgets an error once the field is different", async () => {
  const user = userEvent.setup();
  render(<ClassRoutineActions data={editable} shown={shown} />);
  await user.click(screen.getByRole("button", { name: "Add entry" }));
  const dialog = within(screen.getByRole("dialog"));
  await user.click(dialog.getByRole("button", { name: "Add entry" }));
  expect(dialog.getByText("Room is required.")).toBeTruthy();
  await user.type(dialog.getByLabelText("Room"), "3");
  expect(dialog.queryByText("Room is required.")).toBeNull();
});

it("leads from a course without a teacher to its semester", async () => {
  const user = userEvent.setup();
  render(<ClassRoutineActions data={data} shown={shown} />);
  await user.click(screen.getByRole("button", { name: "Add entry" }));
  expect(screen.getByText(/MTE 2205 has no teacher yet/)).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Add a teacher" }).getAttribute("href"),
  ).toBe("/dashboard/admin/semesters?series=24&semester=semester");
});

it("says that the timetable was published", async () => {
  const user = userEvent.setup();
  render(<ClassRoutineActions data={editable} shown={shown} />);
  await user.click(screen.getByRole("button", { name: "Publish timetable" }));
  expect(publishSectionAction).toHaveBeenCalled();
  expect(screen.getByText("Published")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Publish/ })).toBeNull();
});

it("notes that a semester exam is in a week with classes", async () => {
  const user = userEvent.setup();
  await openBoard(user, true, true);
  await user.click(screen.getByTitle(/Semester exam/));
  expect(screen.queryByText(/Classes are not over yet/)).toBeNull();
  fireEvent.change(screen.getByLabelText("Date"), {
    target: { value: "2026-12-14" },
  });
  expect(screen.getByText(/Classes are not over yet/)).toBeTruthy();
});

const labSemester: SemesterData = {
  ...editable,
  semester: {
    ...editable.semester,
    state: "active",
    routinePublishedAt: "2026-12-01",
    firstTeachingDate: weekStart,
    targetTeachingWeeks: 4,
  },
  courses: [{ ...editable.courses[0], type: "lab" }],
  weeklyMeetings: [
    { ...editable.weeklyMeetings[0], firstPeriod: 1, periodCount: 3 },
  ],
};

it("adds a submission from the selected calendar lab at its start time", async () => {
  const user = userEvent.setup();
  render(<ClassRoutineActions data={labSemester} shown={shown} />);
  await user.click(screen.getByRole("button", { name: /MTE 2205 Sun P1/ }));
  expect(
    screen.getByRole("button", { name: "Delete Exp 1 Report" }),
  ).toBeTruthy();
  expect(screen.queryByText("Exp 2 Report")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Add submission" }));
  await user.type(screen.getByLabelText("Title"), "Design report");
  await user.click(screen.getByRole("button", { name: "Save submission" }));
  expect(saveSubmissionAction).toHaveBeenCalledWith(
    expect.objectContaining({
      courseId: "course",
      semesterId: "semester",
      seriesCode: "24",
      kind: "report",
      title: "Design report",
      dueDate: "2026-12-13",
      dueTime: "08:00",
    }),
  );
});

it("removes and restores the report due in a calendar lab", async () => {
  const user = userEvent.setup();
  const next = {
    ...shown,
    weekStart: "2026-12-19",
    date: "2026-12-19",
    now: Date.parse("2026-12-18T00:00:00Z"),
  };
  const view = render(<ClassRoutineActions data={labSemester} shown={next} />);
  await user.click(screen.getByRole("button", { name: /MTE 2205 Sun P1/ }));
  await user.click(screen.getByRole("button", { name: "Delete Exp 1 Report" }));
  await user.click(screen.getByRole("button", { name: "Delete submission" }));
  const lab = "weekly:meeting:2026-12-13/2026-12-13";
  expect(deleteSubmissionAction).toHaveBeenCalledWith(
    expect.objectContaining({ report: { lab, labGroup: null } }),
  );
  const removed: SemesterData = {
    ...labSemester,
    submissions: [
      {
        id: "removed",
        lab,
        removed: true,
        courseId: "course",
        title: "Exp 1 Report",
        kind: "report",
        files: [],
        dueDate: "2026-12-20",
        dueTime: "08:00",
        version: 1,
        details: null,
      },
    ],
  };
  view.rerender(<ClassRoutineActions data={removed} shown={next} />);
  expect(
    await screen.findByRole("button", { name: "Edit Exp 1 Report" }),
  ).toBeTruthy();
  expect(
    screen.queryByRole("button", { name: "Edit Exp 2 Report" }),
  ).toBeNull();
  await user.click(
    await screen.findByRole("button", { name: "Restore Exp 1 Report" }),
  );
  expect(restoreLabReportAction).toHaveBeenCalledWith({
    id: "removed",
    courseId: "course",
    semesterId: "semester",
    seriesCode: "24",
  });
});

it("edits a standalone deadline without leaving the calendar", async () => {
  const user = userEvent.setup();
  const source: SemesterData = {
    ...labSemester,
    submissions: [
      {
        id: "task",
        courseId: "course",
        kind: "project",
        title: "Circuit design",
        details: null,
        files: [],
        dueDate: weekStart,
        dueTime: "18:00",
        version: 2,
      },
    ],
  };
  render(<ClassRoutineActions data={source} shown={shown} />);
  await user.click(screen.getByRole("button", { name: /Circuit design/ }));
  await user.click(screen.getByRole("button", { name: "Edit Circuit design" }));
  await user.type(screen.getByLabelText("Title"), " review");
  await user.click(screen.getByRole("button", { name: "Save submission" }));
  expect(saveSubmissionAction).toHaveBeenCalledWith(
    expect.objectContaining({
      id: "task",
      version: 2,
      title: "Circuit design review",
      dueTime: "18:00",
    }),
  );
});
