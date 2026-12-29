// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { addSession, editSession, removeSession } from "@/lib/focus/actions";
import { todayInDhaka } from "@/lib/schedule/dates";
import { choose } from "@/test/choose";
import Sessions from "./sessions";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("@/lib/focus/actions", () => ({
  addSession: vi.fn(),
  editSession: vi.fn(),
  removeSession: vi.fn(),
}));
beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

const today = todayInDhaka();
const page = () => (
  <Sessions
    roll="1"
    today={today}
    courses={[{ id: "signals", code: "EEE 2287" }]}
    sessions={[
      {
        id: "one",
        courseId: "signals",
        course: "EEE 2287",
        minutes: 12,
        manual: false,
        date: today,
        time: "09:30",
      },
    ]}
  />
);
const button = (name: string | RegExp) => screen.getByRole("button", { name });

it("adds a session, and keeps the form when something is wrong", async () => {
  const user = userEvent.setup();
  render(page());
  await user.click(button("Add session"));
  await choose(screen.getByRole("combobox", { name: "Course" }), "EEE 2287");
  await user.clear(screen.getByLabelText("Minutes"));
  await user.type(screen.getByLabelText("Minutes"), "40");
  vi.mocked(addSession).mockResolvedValueOnce("That time is still to come.");
  await user.click(button("Add session"));
  expect((await screen.findByRole("alert")).textContent).toBe(
    "That time is still to come.",
  );
  expect(refresh).not.toHaveBeenCalled();

  vi.mocked(addSession).mockResolvedValueOnce("");
  await user.click(await screen.findByRole("button", { name: "Add session" }));
  expect(addSession).toHaveBeenLastCalledWith("1", {
    courseId: "signals",
    minutes: 40,
    date: today,
    time: expect.stringMatching(/^\d\d:\d\d$/),
  });
  await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(refresh).toHaveBeenCalledTimes(1);
});

it("corrects one, and says when that takes its XP", async () => {
  const user = userEvent.setup();
  render(page());
  await user.click(button("Edit EEE 2287, Today, 9:30 AM"));
  const minutes = screen.getByLabelText<HTMLInputElement>("Minutes");
  expect(minutes.value).toBe("12");
  expect(screen.getByLabelText<HTMLInputElement>("Finished at").value).toBe(
    "09:30",
  );
  await user.clear(minutes);
  await user.type(minutes, "20");
  expect(screen.getByRole("status").textContent).toMatch(/XP is taken off/);
  await user.clear(minutes);
  await user.type(minutes, "10");
  expect(screen.queryByRole("status")).toBeNull();
  await choose(screen.getByRole("combobox", { name: "Day" }), "Yesterday");
  expect(screen.getByRole("status")).toBeTruthy();
  await choose(screen.getByRole("combobox", { name: "Day" }), "Today");
  expect(screen.queryByRole("status")).toBeNull();
  await choose(
    screen.getByRole("combobox", { name: "Course" }),
    "General study",
  );
  vi.mocked(editSession).mockResolvedValueOnce("");
  await user.click(button("Save changes"));
  expect(editSession).toHaveBeenCalledExactlyOnceWith("1", "one", {
    courseId: null,
    minutes: 10,
    date: today,
    time: "09:30",
  });
  await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(refresh).toHaveBeenCalledTimes(1);
});

it("asks before it deletes one", async () => {
  const user = userEvent.setup();
  render(page());
  await user.click(button("Delete EEE 2287, Today, 9:30 AM"));
  expect(removeSession).not.toHaveBeenCalled();
  await user.click(button("Delete session"));
  expect(removeSession).toHaveBeenCalledExactlyOnceWith("1", "one");
  await vi.waitFor(() => expect(refresh).toHaveBeenCalledTimes(1));
});
