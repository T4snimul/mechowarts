// @vitest-environment jsdom
import {
  act,
  cleanup,
  render,
  renderHook,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { saveScheduleAction } from "@/lib/schedule/actions";
import type { SemesterData } from "@/lib/schedule/types";
import { forgetEdits, plannedEdits } from "@/test/edits";
import SaveBar from "./save-bar";
import UnsavedSchedule from "./unsaved-schedule";
import { useScheduleDraft, useScheduleEdit } from "./use-schedule-draft";

const nav = vi.hoisted(() => ({ path: "/dashboard" }));
vi.mock("next/navigation", () => ({
  usePathname: () => nav.path,
  useRouter: () => ({ refresh: vi.fn() }),
}));
vi.mock("@/lib/schedule/actions", () => ({ saveScheduleAction: vi.fn() }));

const semester = (version = 2, more: object = {}) =>
  ({
    semester: {
      id: "semester",
      seriesCode: "24",
      firstTeachingDate: "2026-12-12",
      targetTeachingWeeks: 13,
      state: "active",
      vacations: [],
      version,
    },
    courses: [],
    weeklyMeetings: [],
    calendarChanges: [],
    classTests: [],
    finalExams: [],
    results: [],
    ...more,
  }) as unknown as SemesterData;

function Page({ saved }: { saved: SemesterData }) {
  const draft = useScheduleDraft(saved);
  const names = draft.data.semester.vacations?.map(({ name }) => name);
  return (
    <>
      <p data-testid="vacations">{names?.join(", ")}</p>
      <SaveBar semester={saved.semester} draft={draft} />
    </>
  );
}
const shown = () => screen.getByTestId("vacations").textContent;
const button = (name: string) => screen.getByRole("button", { name });

/** Plans a vacation of one day in the draft that is shown now. */
function plan(name: string, day: string, saved = semester()) {
  const { result } = renderHook(() => {
    const { data } = useScheduleDraft(saved);
    return useScheduleEdit(data);
  });
  act(() => {
    result.current.run("saveVacation", { name, start: day, end: day });
  });
}

beforeEach(() => {
  vi.mocked(saveScheduleAction).mockReset();
  nav.path = "/dashboard";
});
afterEach(() => {
  cleanup();
  forgetEdits();
});

it("sends nothing until it is saved, and then everything at once", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Page saved={semester()} />);
  expect(screen.queryByRole("region")).toBeNull();
  plan("Eid", "2027-01-02");
  plan("Puja", "2027-01-09");
  expect(shown()).toBe("Eid, Puja");
  expect(screen.getByText("2 unsaved changes")).toBeTruthy();
  expect(saveScheduleAction).not.toHaveBeenCalled();

  vi.mocked(saveScheduleAction).mockResolvedValue({
    ok: true,
    data: { version: 3 },
  });
  const edits = plannedEdits();
  await user.click(button("Save changes"));
  expect(saveScheduleAction).toHaveBeenCalledExactlyOnceWith({
    semesterId: "semester",
    seriesCode: "24",
    expectedVersion: 2,
    edits,
  });
  await waitFor(() => expect(screen.queryByRole("region")).toBeNull());
  expect(shown()).toBe("Eid, Puja");

  // The page comes with what was saved, and nothing is there twice.
  rerender(
    <Page
      saved={semester(3, {
        semester: {
          ...semester(3).semester,
          vacations: [{ name: "Eid", start: "2027-01-02", end: "2027-01-02" }],
        },
      })}
    />,
  );
  expect(shown()).toBe("Eid");
});

it("keeps the changes when saving fails", async () => {
  const user = userEvent.setup();
  render(<Page saved={semester()} />);
  plan("Eid", "2027-01-02");
  vi.mocked(saveScheduleAction).mockResolvedValue({
    ok: false,
    error: "Could not save. Try again.",
  });
  await user.click(button("Save changes"));
  expect(await screen.findByText(/Could not save/)).toBeTruthy();
  expect(shown()).toBe("Eid");
  expect(button("Save changes")).toHaveProperty("disabled", false);
});

it("takes one change back, or all after asking", async () => {
  const user = userEvent.setup();
  render(<Page saved={semester()} />);
  plan("Eid", "2027-01-02");
  plan("Puja", "2027-01-09");
  await user.click(button("Undo the last change"));
  expect(shown()).toBe("Eid");
  await user.click(button("Discard"));
  const dialog = await screen.findByRole("alertdialog");
  expect(shown()).toBe("Eid");
  await user.click(within(dialog).getByRole("button", { name: "Discard" }));
  await waitFor(() => expect(plannedEdits()).toEqual([]));
  expect(shown()).toBe("");
  expect(saveScheduleAction).not.toHaveBeenCalled();
});

it("does not save a change that no longer fits", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Page saved={semester()} />);
  plan("Eid", "2027-01-02");
  rerender(
    <Page
      saved={semester(3, {
        semester: {
          ...semester(3).semester,
          vacations: [
            { name: "Winter", start: "2027-01-01", end: "2027-01-05" },
          ],
        },
      })}
    />,
  );
  expect(screen.getByRole("alert").textContent).toContain(
    "Another vacation has some of these days already.",
  );
  expect(button("Save changes")).toHaveProperty("disabled", true);
  await user.click(button("Leave it out"));
  expect(screen.queryByRole("region")).toBeNull();
  expect(shown()).toBe("Winter");
});

it("reminds of unsaved changes on other pages, and before leaving", () => {
  render(<UnsavedSchedule />);
  const leave = () => {
    const event = new Event("beforeunload", { cancelable: true });
    window.dispatchEvent(event);
    return event.defaultPrevented;
  };
  expect(screen.queryByRole("link")).toBeNull();
  expect(leave()).toBe(false);
  plan("Eid", "2027-01-02");
  expect(screen.getByRole("link", { name: /Go back and save/ })).toBeTruthy();
  expect(leave()).toBe(true);
  cleanup();
  nav.path = "/dashboard/schedule/class-routine";
  render(<UnsavedSchedule />);
  expect(screen.queryByRole("link")).toBeNull();
  expect(leave()).toBe(true);
});
