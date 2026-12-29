// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import CourseActions from "./course-actions";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/lib/challenges/actions", () => ({ sendChallenge: vi.fn() }));
vi.mock("@/components/challenges/options", () => ({
  loadOptions: async () => ({ courses: [], classmates: [] }),
}));
afterEach(cleanup);

it("keeps the timer and the challenge behind one button", async () => {
  const user = userEvent.setup();
  render(<CourseActions course="EEE 2287" focus="/timer?course=1" />);
  const more = screen.getByRole("button", { name: "More" });
  expect(screen.queryByRole("button", { name: "Challenge" })).toBeNull();
  await user.click(more);
  expect(
    screen.getByRole("link", { name: "Start focus" }).getAttribute("href"),
  ).toBe("/timer?course=1");
  await user.click(screen.getByRole("button", { name: "Challenge" }));
  expect(
    await screen.findByRole("dialog", { name: "Challenge classmates" }),
  ).toBeTruthy();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(document.activeElement).toBe(more));
});
