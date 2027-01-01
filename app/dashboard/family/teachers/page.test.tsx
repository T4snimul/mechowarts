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
}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({
    ownSeries: "24",
    ownSeriesConfigured: true,
  }),
}));
vi.mock("@/lib/schedule/queries", () => ({
  getSemesterOptions: async () => [{ id: "1", state: "active" }],
  loadSemesterData: async () => ({
    courses: [
      { code: "EEE 2287", teachers: [{ teacherName: "Md. Firoj Ali" }] },
      { code: "EEE 2288", teachers: [{ teacherName: "Md. Firoj Ali" }] },
      { code: "ME 2255", teachers: [{ teacherName: "KTZ" }] },
    ],
  }),
}));
afterEach(cleanup);
const part = (name: string) => within(screen.getByRole("region", { name }));

it("lists the department by rank, with contacts matched by RUET profile", async () => {
  render(await Teachers());
  const roster = faculty.filter((t) => t.department === "MTE");
  expect(directory.members).toHaveLength(roster.length);
  const rows = part("The department").getAllByRole("article");
  // The head comes first, and is not there twice.
  expect(rows).toHaveLength(roster.length);
  expect(rows[0].getAttribute("aria-label")).toBe("Md. Firoj Ali");
  for (const teacher of roster) {
    const contact = directory.members.find(
      (c) => c.profile === teacher.profile,
    )!;
    const row = within(
      part("The department").getByRole("article", { name: teacher.fullName }),
    );
    expect(row.getByText(new RegExp(contact.designation + "$"))).toBeTruthy();
    const href = (name: RegExp) =>
      row.getByRole("link", { name }).getAttribute("href");
    expect(href(/^Call/)).toBe("tel:+" + contact.phone.replace(/\D/g, ""));
    expect(href(/^Write to/)).toBe("mailto:" + contact.email);
    expect(href(/^RUET profile/)).toBe(teacher.profile);
  }
});

it("has the student's own teachers on top, with their courses", async () => {
  render(await Teachers());
  screen.getByRole("heading", { level: 1, name: "Your 2 teachers come first" });
  const own = part("Your teachers");
  const card = within(own.getByRole("article", { name: "Md. Firoj Ali" }));
  expect(card.getByText("EEE 2287")).toBeTruthy();
  expect(card.getByText("EEE 2288")).toBeTruthy();
  expect(card.getByRole("link", { name: "Call Md. Firoj Ali" })).toBeTruthy();
  // One that is not in the directory has only a name.
  const other = within(own.getByRole("article", { name: "KTZ" }));
  expect(other.queryByRole("link")).toBeNull();
  // Counted once, though they are in both parts.
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "firoj" },
  });
  expect(screen.getByRole("status").textContent).toBe("1 match");
});

it("opens the number, the address and the office in a panel", async () => {
  render(await Teachers());
  fireEvent.click(
    part("The department").getByRole("button", { name: "Md. Firoj Ali" }),
  );
  const contact = directory.members.find((c) => c.office.includes("332"))!;
  const panel = within(screen.getByRole("dialog", { name: "Md. Firoj Ali" }));
  for (const text of [contact.phone, contact.email, contact.office])
    expect(panel.getByText(text)).toBeTruthy();
});
