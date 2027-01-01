// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import AdminPanel from "@/components/admin/admin-panel";
import {
  assignRoleAction,
  createSeriesAction,
  deleteSeriesAction,
  placeStudentAction,
  removeRoleAction,
} from "@/lib/schedule/actions";
import { setGraduated } from "@/lib/alumni/actions";
import { deleteAccount, reviewRoll } from "@/lib/roll-actions";
import { setStudentGender } from "@/lib/student-profile-actions";
import type { Placement, RoleAssignment } from "@/lib/schedule/types";
import type { RegisteredUser } from "@/lib/student-directory";
import Users from "./users";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/lib/alumni/actions", () => ({
  setGraduated: vi.fn().mockResolvedValue({ ok: true }),
}));
vi.mock("@/lib/roll-actions", () => ({
  resetRollPassword: vi.fn(),
  reviewRoll: vi.fn(),
  deleteAccount: vi.fn(),
}));
vi.mock("@/lib/student-profile-actions", () => ({
  setStudentGender: vi.fn().mockResolvedValue({ ok: true }),
}));
vi.mock("@/lib/schedule/actions", () => ({
  assignRoleAction: vi.fn().mockResolvedValue({ ok: true }),
  removeRoleAction: vi.fn().mockResolvedValue({ ok: true }),
  createSeriesAction: vi.fn(),
  placeStudentAction: vi.fn().mockResolvedValue({ ok: true }),
  deleteSeriesAction: vi.fn().mockResolvedValue({ ok: true }),
}));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const base = { gender: null, image: null, google: false, account: null };
const used = { approved: true, used: true, shared: false };
const users: RegisteredUser[] = [
  { ...base, roll: "2308002", name: "Rafi Ahmed", google: true },
  {
    ...base,
    roll: "2408001",
    name: "Anika Rahman",
    account: { id: "a", ...used },
  },
  {
    ...base,
    roll: "2408003",
    name: "Nabil Khan",
    account: { id: "n", approved: false, used: false, shared: false },
  },
  { ...base, roll: "2408020", name: "Site Admin", google: true },
];
const roles: RoleAssignment[] = [
  { roll: "2408001", seriesCode: "24", role: "cr" },
];
const list = {
  users,
  roles,
  series: ["23", "24"],
  administrator: "2408020",
  me: "2408020",
  incomplete: false,
};
/** Of a student, in the last list that has them. The one above is the series. */
const row = (name: string) =>
  within(screen.getAllByText(name).at(-1)!.closest("li") as HTMLElement);

it("lists Google and roll users together with the actions that apply", async () => {
  render(<Users {...list} admin />);
  const google = row("Rafi Ahmed");
  expect(google.getByText("2308002")).toBeTruthy();
  const user = userEvent.setup();
  await user.click(google.getByRole("button", { name: /Rafi Ahmed/ }));
  const panel = within(screen.getByRole("dialog", { name: "Rafi Ahmed" }));
  expect(panel.getByText("Google")).toBeTruthy();
  expect(panel.getByText("Student")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Reset|Take away/ })).toBeNull();
  expect(screen.getByRole("button", { name: "Assign role" })).toBeTruthy();
  await user.keyboard("{Escape}");

  const representative = row("Anika Rahman");
  expect(representative.getByText("Class representative")).toBeTruthy();
  await user.click(
    representative.getByRole("button", { name: /Anika Rahman/ }),
  );
  for (const name of ["Assign role", "Reset password", "Take away approval"])
    expect(screen.getByRole("button", { name })).toBeTruthy();
  await user.keyboard("{Escape}");

  const pending = row("Nabil Khan");
  expect(pending.getByRole("button", { name: "Approve" })).toBeTruthy();
  expect(pending.queryByRole("button", { name: /Assign role/ })).toBeNull();

  expect(row("Site Admin").getByText("Admin")).toBeTruthy();
  await user.click(row("Site Admin").getByRole("button"));
  expect(
    screen.queryByRole("button", { name: /Assign|Reset|Take away/ }),
  ).toBeNull();
});

it("puts a student who took a re-add in another semester and group", async () => {
  Element.prototype.scrollIntoView ??= () => {};
  const user = userEvent.setup();
  const levels = { "23": "3-1", "24": "2-2" };
  const { rerender } = render(<Users {...list} admin levels={levels} />);
  await user.click(row("Rafi Ahmed").getByRole("button"));
  const panel = within(screen.getByRole("dialog", { name: "Rafi Ahmed" }));
  expect(panel.getByText("3-1 with 23 Series, 1st 30")).toBeTruthy();
  await user.click(panel.getByRole("button", { name: "Semester and group" }));

  const form = within(
    screen.getByRole("dialog", { name: "Semester and group" }),
  );
  const save = form.getByRole("button", { name: "Save" });
  expect(save).toHaveProperty("disabled", true);
  const choose = async (label: string, option: string) => {
    await user.click(form.getByRole("combobox", { name: label }));
    await user.click(screen.getByRole("option", { name: option }));
  };
  await choose("Semester", "2-2 with 24 Series");
  await choose("Group", "2nd 30");
  expect(
    form.getByText(/The roll says 3-1 with 23 Series, 1st 30/),
  ).toBeTruthy();
  await user.click(save);
  const place = { roll: "2308002", seriesCode: "24", labGroup: "second" };
  expect(placeStudentAction).toHaveBeenCalledWith(place);
  expect(
    await screen.findByText(
      "Rafi Ahmed (2308002) is now in 2-2 with 24 Series, 2nd 30.",
    ),
  ).toBeTruthy();

  // The list says who studies somewhere else.
  const places = [place as Placement];
  rerender(<Users {...list} admin={false} levels={levels} places={places} />);
  expect(
    row("Rafi Ahmed").getByText("2-2 with 24 Series, 2nd 30"),
  ).toBeTruthy();
  await user.click(row("Rafi Ahmed").getByRole("button"));
  expect(
    screen.queryByRole("button", { name: "Semester and group" }),
  ).toBeNull();
});

it("hides role and password controls from representatives", async () => {
  render(<Users {...list} admin={false} incomplete />);
  await userEvent.setup().click(row("Anika Rahman").getByRole("button"));
  expect(
    screen.queryByRole("button", { name: /Assign role|Reset password/ }),
  ).toBeNull();
  expect(
    screen.getByRole("button", { name: "Take away approval" }),
  ).toBeTruthy();
  await userEvent.setup().keyboard("{Escape}");
  expect(screen.getByText(/could not be loaded/)).toBeTruthy();
});

it("never offers to take away your own login", async () => {
  render(<Users {...list} admin={false} me="2408001" />);
  await userEvent.setup().click(row("Anika Rahman").getByRole("button"));
  expect(
    screen.queryByRole("button", { name: "Take away approval" }),
  ).toBeNull();
});

it("names the student, and leaves deleting a used account to the administrator", async () => {
  const user = userEvent.setup();
  const revoked = {
    ...base,
    roll: "2408004",
    name: "Oishi Roy",
    account: { id: "o", approved: false, used: true, shared: false },
  };
  const { rerender } = render(<Users {...list} admin users={[revoked]} />);
  // It is not a new request.
  expect(screen.queryByText("To approve")).toBeNull();
  await user.click(screen.getByRole("button", { name: /Oishi Roy/ }));
  expect(screen.getByRole("button", { name: "Approve again" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Delete account" }));
  const sure = screen.getByRole("alertdialog", {
    name: "Delete the account of Oishi Roy?",
  });
  expect(sure.textContent).toContain("can’t be undone");
  await user.keyboard("{Escape}");

  rerender(<Users {...list} admin={false} users={[revoked]} />);
  expect(screen.getByRole("button", { name: "Approve again" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Delete|Reject/ })).toBeNull();
});

it("says that the account and its role are gone", async () => {
  const user = userEvent.setup();
  const gone = {
    ...users[1],
    account: { ...users[1].account!, approved: false },
  };
  vi.mocked(deleteAccount).mockResolvedValue({ ok: true });
  const { rerender } = render(<Users {...list} admin users={[gone]} />);
  await user.click(row("Anika Rahman").getByRole("button"));
  await user.click(screen.getByRole("button", { name: "Delete account" }));
  const sure = within(screen.getByRole("alertdialog"));
  expect(
    sure.getByText(/role as class representative is taken away too/),
  ).toBeTruthy();
  await user.click(sure.getByRole("button", { name: "Delete account" }));
  expect(
    await screen.findByText(
      "The account of Anika Rahman (2408001) was deleted.",
    ),
  ).toBeTruthy();

  // A Google account goes the same way, in one step.
  rerender(<Users {...list} admin />);
  await user.click(row("Rafi Ahmed").getByRole("button"));
  await user.click(screen.getByRole("button", { name: "Delete account" }));
  await user.click(
    within(screen.getByRole("alertdialog")).getByRole("button", {
      name: "Delete account",
    }),
  );
  expect(deleteAccount).toHaveBeenLastCalledWith("2308002");
});

it("names the notes on sale before nobody can answer their buyers", async () => {
  const user = userEvent.setup();
  const sale = { roll: "2408001", title: "Signals solved", onSale: true };
  const sales = [
    { ...sale, waiting: 2 },
    { ...sale, title: "Old notes", onSale: false, waiting: 1 },
    { ...sale, roll: "2408003", title: "Of someone else", waiting: 1 },
  ];
  const { rerender } = render(<Users {...list} admin sales={sales} />);
  await user.click(row("Anika Rahman").getByRole("button"));
  await user.click(screen.getByRole("button", { name: "Take away approval" }));
  const question = () => screen.getByRole("alertdialog").textContent;
  expect(question()).toMatch(
    /“Signals solved” is on sale\. Nobody can buy it until .* can still read it\. 3 students paid and still wait for an answer\./,
  );
  await user.keyboard("{Escape}");
  const gone = {
    ...users[1],
    account: { ...users[1].account!, approved: false },
  };
  rerender(<Users {...list} admin users={[gone]} sales={sales} />);
  await user.click(screen.getByRole("button", { name: "Delete account" }));
  expect(question()).toContain(
    "“Signals solved” and “Old notes” can’t be opened any more, also by students who paid",
  );
});

it("takes the buttons away when somebody else has decided already", async () => {
  const user = userEvent.setup();
  vi.mocked(reviewRoll).mockResolvedValueOnce({
    ok: false,
    error: "Could not check. Please try again.",
  });
  render(<Users {...list} admin={false} />);
  const pending = row("Nabil Khan");
  await user.click(pending.getByRole("button", { name: "Approve" }));
  expect(reviewRoll).toHaveBeenCalledWith({ id: "n", decision: "approve" });
  expect(await pending.findByText(/try again/)).toBeTruthy();
  expect(pending.getByRole("button", { name: "Reject" })).toBeTruthy();

  vi.mocked(reviewRoll).mockResolvedValueOnce({
    ok: false,
    error: "This account is not here any more.",
    stale: true,
  });
  await user.click(pending.getByRole("button", { name: "Approve" }));
  expect(await pending.findByText(/not here any more/)).toBeTruthy();
  expect(pending.queryByRole("button", { name: /Approve|Reject/ })).toBeNull();
  expect(pending.getByRole("button", { name: "Load the latest" })).toBeTruthy();
});

it("forgets what was wrong with a series once the number is corrected", async () => {
  const user = userEvent.setup();
  vi.mocked(createSeriesAction).mockResolvedValue({
    ok: false,
    error: "Use the first two digits of the roll numbers, from 10 to 27.",
  });
  render(<AdminPanel series={["24"]} roles={[]} users={[]} />);
  await user.click(screen.getByRole("button", { name: "Add series" }));
  const code = screen.getByLabelText("Series code");
  await user.type(code, "99{Enter}");
  expect(createSeriesAction).toHaveBeenCalledWith({ code: "99" });
  expect(await screen.findByRole("alert")).toBeTruthy();
  await user.clear(code);
  expect(screen.queryByRole("alert")).toBeNull();
});

it("moves a series to the alumni after asking, and back at once", async () => {
  const user = userEvent.setup();
  const panel = (graduated: string[]) => (
    <AdminPanel
      series={["21", "24"]}
      graduated={graduated}
      roles={[]}
      users={[]}
    />
  );
  const { rerender } = render(panel([]));
  await user.click(
    screen.getByRole("button", { name: "Mark 21 Series as graduated" }),
  );
  expect(setGraduated).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Mark as graduated" }));
  expect(setGraduated).toHaveBeenCalledWith({ code: "21", graduated: true });
  expect(
    await screen.findByText(/21 Series is on the Alumni page now/),
  ).toBeTruthy();
  rerender(panel(["21"]));
  await user.click(
    screen.getByRole("button", { name: "21 Series has not graduated" }),
  );
  expect(setGraduated).toHaveBeenLastCalledWith({
    code: "21",
    graduated: false,
  });
});

it("warns when a new request would get the role of an old account", () => {
  const { rerender } = render(<Users {...list} admin />);
  expect(screen.queryByText(/This roll is still/)).toBeNull();
  rerender(
    <Users {...list} admin roles={[{ ...roles[0], roll: "2408003" }]} />,
  );
  expect(
    screen.getByText(/still class representative\. Approving gives/),
  ).toBeTruthy();
});

it("warns when a new request would open somebody else's marks", () => {
  const shared = {
    ...users[2],
    account: { ...users[2].account!, shared: true },
  };
  render(<Users {...list} admin={false} users={[shared]} />);
  expect(screen.getByText(/make sure it is the same student/)).toBeTruthy();
});

it("assigns a content manager by typing a roll number", async () => {
  const user = userEvent.setup();
  render(<AdminPanel series={["23", "24"]} roles={[]} users={users} />);
  expect(screen.getAllByText("Choose someone")).toHaveLength(4);
  await user.click(screen.getByRole("button", { name: "Assign role" }));
  const roll = screen.getByLabelText("Roll number");
  await user.type(roll, "2408003");
  expect(screen.getByText("Nabil Khan is waiting for approval.")).toBeTruthy();
  await user.clear(roll);
  await user.type(roll, "2408099");
  expect(screen.getByText(/No registered student/)).toBeTruthy();
  await user.clear(roll);
  await user.type(roll, "2408001");
  expect(screen.getByText("Anika Rahman")).toBeTruthy();
  expect(
    screen.getByRole("combobox", { name: "Series" }).textContent,
  ).toContain("24");
  await user.click(screen.getByRole("radio", { name: /Content manager/ }));
  const dialog = within(screen.getByRole("dialog"));
  await user.click(dialog.getByRole("button", { name: "Assign role" }));
  expect(assignRoleAction).toHaveBeenCalledWith({
    roll: "2408001",
    seriesCode: "24",
    role: "cm",
  });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(
    screen.getByText("2408001 is now a content manager for 24 Series."),
  ).toBeTruthy();
});

it("fills in the roll from a user's row", async () => {
  const user = userEvent.setup();
  render(<Users {...list} admin />);
  await user.click(row("Rafi Ahmed").getByRole("button"));
  await user.click(screen.getByRole("button", { name: "Assign role" }));
  const dialog = within(screen.getByRole("dialog", { name: "Assign a role" }));
  const field = dialog.getByLabelText("Roll number") as HTMLInputElement;
  expect(field.value).toBe("2308002");
  expect(
    dialog.getByRole("combobox", { name: "Series" }).textContent,
  ).toContain("23");
});

it("removes a role after confirmation, even without a matching user", async () => {
  const user = userEvent.setup();
  render(<AdminPanel series={["24"]} roles={roles} users={[]} />);
  await user.click(
    screen.getByRole("button", {
      name: "Remove 2408001 as class representative",
    }),
  );
  expect(removeRoleAction).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Remove" }));
  expect(removeRoleAction).toHaveBeenCalledWith(roles[0]);
});

it("deletes a series only while nothing is in it", async () => {
  const user = userEvent.setup();
  render(
    <AdminPanel
      series={["24", "99"]}
      empty={["99"]}
      roles={roles}
      users={[]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Delete series" }));
  const question = within(screen.getByRole("alertdialog"));
  expect(question.getByText("Delete 99 Series?")).toBeTruthy();
  await user.click(question.getByRole("button", { name: "Delete" }));
  expect(deleteSeriesAction).toHaveBeenCalledWith({ code: "99" });
});

it("shows the gender of a student, and lets only the administrator correct it", async () => {
  const user = userEvent.setup();
  const told = users.map((one) => ({ ...one, gender: "female" as const }));
  const view = render(<Users {...list} users={told} admin={false} />);
  expect(row("Nabil Khan").getByText(/2408003 · Female/)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: /Rafi Ahmed/ }));
  expect(screen.queryByRole("combobox", { name: "Gender" })).toBeNull();
  expect(within(screen.getByRole("dialog")).getByText("Female")).toBeTruthy();
  view.unmount();

  render(<Users {...list} users={told} admin />);
  await user.click(screen.getByRole("button", { name: /Rafi Ahmed/ }));
  await user.click(screen.getByRole("combobox", { name: "Gender" }));
  await user.click(screen.getByRole("option", { name: "Male" }));
  expect(setStudentGender).toHaveBeenCalledWith({
    roll: "2308002",
    gender: "male",
  });
});

it("moves from waiting to accounts when the last approval is gone", () => {
  const view = render(<Users {...list} admin />);
  const sections = within(screen.getByRole("group", { name: "Manage users" }));
  expect(sections.getByText("Waiting").getAttribute("aria-pressed")).toBe(
    "true",
  );
  view.rerender(<Users {...list} admin users={[users[0]]} />);
  expect(sections.queryByText("Waiting")).toBeNull();
  expect(sections.getByText("Accounts").getAttribute("aria-pressed")).toBe(
    "true",
  );
});

it("searches beyond the first six accounts on a narrow screen", async () => {
  const many = Array.from({ length: 8 }, (_, i) => ({
    ...users[0],
    roll: "230800" + i,
    name: "Student " + i,
  }));
  const user = userEvent.setup();
  render(<Users {...list} admin users={many} />);
  expect(screen.queryByText("Student 7")).toBeNull();
  await user.click(screen.getByRole("button", { name: /Show more/ }));
  expect(screen.getByText("Student 7")).toBeTruthy();
  const search = screen.getByRole("searchbox");
  await user.type(search, "2308007");
  expect(screen.getByText("Student 7")).toBeTruthy();
  expect(screen.queryByText("Student 1")).toBeNull();
  await user.clear(search);
  expect(screen.queryByText("Student 7")).toBeNull();
});
