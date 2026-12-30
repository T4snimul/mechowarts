// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import directory from "@/data/ruet-teacher-contacts.json";
import faculty from "@/data/ruet-faculty.json";
import Teachers from "./page";

vi.mock("@/lib/student-session", () => ({
  requireStudent: vi.fn(),
  getStudentSession: async () => ({ pendingApproval: false }),
}));
afterEach(cleanup);
it("groups MTE teachers by rank with contacts matched by RUET profile", async () => {
  render(await Teachers());
  expect(
    screen
      .getAllByRole("region")
      .map((s) => within(s).getByRole("heading", { level: 2 }).textContent),
  ).toEqual(["Head", "Associate Professor", "Assistant Professor", "Lecturer"]);
  const roster = faculty.filter((t) => t.department === "MTE");
  expect(directory.members).toHaveLength(roster.length);
  for (const teacher of roster) {
    const contact = directory.members.find(
      (c) => c.profile === teacher.profile,
    )!;
    const section = within(
      screen.getByRole("region", { name: contact.designation }),
    );
    const card = within(
      section.getByRole("article", { name: teacher.fullName }),
    );
    expect(card.getByText(contact.phone).getAttribute("href")).toBe(
      "tel:+" + contact.phone.replace(/\D/g, ""),
    );
    expect(card.getByText(contact.email).getAttribute("href")).toBe(
      "mailto:" + contact.email,
    );
    expect(card.getByText(contact.office || "Office not listed")).toBeTruthy();
    expect(card.getByRole("link", { name: /^RUET profile/ })).toHaveProperty(
      "href",
      teacher.profile,
    );
  }
});

it("has the head of the department under Head and under their rank", async () => {
  render(await Teachers());
  for (const name of ["Head", "Associate Professor"])
    expect(
      within(screen.getByRole("region", { name })).getByText("Md. Firoj Ali"),
    ).toBeTruthy();
  const head = within(screen.getByRole("region", { name: "Head" }));
  expect(head.getAllByRole("article")).toHaveLength(1);
  // Counted once, though there are two cards.
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "firoj" },
  });
  expect(screen.getByRole("status").textContent).toBe("1 match");
});
