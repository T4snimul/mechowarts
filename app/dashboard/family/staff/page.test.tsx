// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import directory from "@/data/ruet-staff.json";
import StaffPage from "./page";

vi.mock("@/lib/student-session", () => ({ requireStudent: vi.fn() }));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => ({}),
}));
vi.mock("@/lib/student-profile-data", () => ({
  getStaffRows: async () => [
    { id: "one", name: directory.members[0].name, role: null, contact: null },
    { id: "two", name: "Local staff member", role: "Assistant", contact: null },
  ],
}));
afterEach(cleanup);
it("shows the RUET contacts and additional staff without duplicating matching entries", async () => {
  render(await StaffPage());
  for (const member of directory.members) {
    expect(screen.getAllByText(member.name)).toHaveLength(1);
    const card = within(screen.getByRole("article", { name: member.name }));
    if (member.email)
      expect(
        card.getByRole("link", { name: /^Write to/ }).getAttribute("href"),
      ).toBe("mailto:" + member.email);
    if (member.phone)
      expect(
        card.getByRole("link", { name: /^Call/ }).getAttribute("href"),
      ).toMatch(/^tel:\+?\d+$/);
  }
  expect(screen.getByText("Local staff member")).toBeTruthy();
});
