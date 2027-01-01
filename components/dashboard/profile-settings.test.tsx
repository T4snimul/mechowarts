// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { rollLogout, setOwnPassword } from "@/lib/roll-actions";
import {
  removeCalendarAddress,
  saveCalendarAddress,
} from "@/lib/google-calendar/actions";
import { chooseColours } from "@/lib/donations/actions";
import ProfileSettings from "./profile-settings";

vi.mock("@/lib/google-calendar/actions", () => ({
  saveCalendarAddress: vi.fn(),
  removeCalendarAddress: vi.fn(),
}));
const router = vi.hoisted(() => ({ refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/donations/actions", () => ({ chooseColours: vi.fn() }));
vi.mock("@/lib/roll-actions", () => ({
  rollLogout: vi.fn(),
  setOwnPassword: vi.fn(),
}));
const clerk = vi.hoisted(() => ({
  signOut: vi.fn(),
  openUserProfile: vi.fn(),
}));
vi.mock("@clerk/nextjs", () => ({ useClerk: () => clerk }));
const theme = vi.hoisted(() => ({ resolvedTheme: "light", setTheme: vi.fn() }));
vi.mock("next-themes", () => ({ useTheme: () => theme }));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const google = { roll: "2408001", password: false };

it("signs a Google student out through Clerk", async () => {
  const user = userEvent.setup();
  render(<ProfileSettings google={google} toggleEditing={vi.fn()} />);
  await user.click(screen.getByRole("button", { name: "Google account" }));
  expect(clerk.openUserProfile).toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Sign out" }));
  expect(clerk.signOut).toHaveBeenCalledWith({ redirectUrl: "/sign-in" });
  expect(rollLogout).not.toHaveBeenCalled();
});

it("keeps editing controls and the Google account from everyone else", async () => {
  const user = userEvent.setup();
  render(<ProfileSettings toggleEditing={vi.fn()} />);
  expect(screen.queryByRole("switch", { name: /Editing controls/ })).toBeNull();
  expect(screen.queryByRole("button", { name: "Google account" })).toBeNull();
  expect(screen.queryByRole("button", { name: /password/ })).toBeNull();
  await user.click(screen.getByRole("radio", { name: "Dark" }));
  expect(theme.setTheme).toHaveBeenCalledWith("dark");
  await user.click(screen.getByRole("button", { name: "Sign out" }));
  expect(rollLogout).toHaveBeenCalled();
});

it("turns editing controls on and off", async () => {
  const toggle = vi.fn(async () => {});
  render(<ProfileSettings editing toggleEditing={toggle} />);
  const control = screen.getByRole("switch", { name: /Editing controls/ });
  expect(control.getAttribute("aria-checked")).toBe("true");
  await userEvent.setup().click(control);
  expect(toggle).toHaveBeenCalledTimes(1);
});

it("lets a Google student set a password, and change it later", async () => {
  const save = vi.mocked(setOwnPassword);
  save.mockResolvedValueOnce("The passwords do not match.");
  save.mockResolvedValueOnce("");
  const user = userEvent.setup();
  render(<ProfileSettings google={google} toggleEditing={vi.fn()} />);
  await user.click(screen.getByRole("button", { name: /^Set a password/ }));
  expect(screen.getByText(/enter 2408001 and this password/)).toBeTruthy();
  expect(screen.queryByText(/Admin pages/)).toBeNull();
  await user.type(screen.getByLabelText("New password"), "gears and springs");
  await user.type(screen.getByLabelText("Confirm new password"), "gears");
  await user.click(screen.getByRole("button", { name: "Save password" }));
  // It stays open, with what was typed.
  expect(screen.getByRole("alert").textContent).toContain("do not match");
  await user.type(
    screen.getByLabelText("Confirm new password"),
    " and springs",
  );
  await user.click(screen.getByRole("button", { name: "Save password" }));
  expect(save.mock.calls[1][0].get("confirm")).toBe("gears and springs");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(
    screen.getByRole("button", { name: /^Change your password/ }).textContent,
  ).toContain("Saved. You can sign in with it now.");
});

it("asks the administrator for a longer password that opens Admin", async () => {
  const user = userEvent.setup();
  render(
    <ProfileSettings
      google={google}
      admin
      editing={false}
      toggleEditing={vi.fn()}
    />,
  );
  await user.click(screen.getByRole("button", { name: /^Set a password/ }));
  expect(screen.getByText(/opens the Admin pages too/)).toBeTruthy();
  expect(screen.getByText(/At least 6 characters/)).toBeTruthy();
  expect(
    screen.getByLabelText<HTMLInputElement>("New password").minLength,
  ).toBe(6);
});

const none = { email: null, link: null, refused: false, on: true };
const link = "https://calendar.google.com/calendar/render?cid=a";

it("shares the calendar with an address, and forgets it again", async () => {
  const save = vi.mocked(saveCalendarAddress);
  save.mockResolvedValueOnce({ ok: false, error: "Try later." });
  save.mockResolvedValueOnce({
    ok: true,
    data: { ...none, email: "rafi@gmail.com", link },
  });
  vi.mocked(removeCalendarAddress).mockResolvedValueOnce({ ok: true });
  const user = userEvent.setup();
  render(<ProfileSettings calendar={none} toggleEditing={vi.fn()} />);
  await user.click(screen.getByRole("button", { name: /^Google Calendar/ }));
  expect(screen.queryByRole("button", { name: "Remove address" })).toBeNull();
  const field = screen.getByLabelText("Your Google address");
  await user.type(field, "rafi@gmail.com");
  await user.click(screen.getByRole("button", { name: "Save address" }));
  // What was typed stays.
  expect((await screen.findByRole("alert")).textContent).toContain("Try later");
  expect((field as HTMLInputElement).value).toBe("rafi@gmail.com");
  await user.click(screen.getByRole("button", { name: "Save address" }));
  expect(save).toHaveBeenLastCalledWith("rafi@gmail.com");
  const add = await screen.findByRole("link", {
    name: "Add to Google Calendar",
  });
  expect(add.getAttribute("href")).toBe(link);
  await user.click(screen.getByRole("button", { name: "Remove address" }));
  expect(await screen.findByLabelText("Your Google address")).toBeTruthy();
});

it("says that Google is waited for, and asks for another address if refused", async () => {
  const user = userEvent.setup();
  const waiting = { ...none, email: "rafi@gmail.com" };
  const { rerender } = render(
    <ProfileSettings calendar={waiting} toggleEditing={vi.fn()} />,
  );
  await user.click(screen.getByRole("button", { name: /Waiting for Google/ }));
  expect(screen.getByText(/You don’t have to do anything/)).toBeTruthy();
  expect(screen.queryByRole("link")).toBeNull();
  // It may be shared by now.
  expect(router.refresh).toHaveBeenCalled();
  rerender(
    <ProfileSettings
      calendar={{ ...waiting, refused: true }}
      toggleEditing={vi.fn()}
    />,
  );
  expect(screen.getByText(/can’t share with rafi@gmail.com/)).toBeTruthy();
  expect(screen.getByRole("button", { name: "Save address" })).toBeTruthy();
});

it("shows no calendar where a series has none", () => {
  render(<ProfileSettings calendar={null} toggleEditing={vi.fn()} />);
  expect(screen.queryByText("Google Calendar")).toBeNull();
});

it("lets a donor choose the colours, and takes it back on an error", async () => {
  vi.mocked(chooseColours)
    .mockResolvedValueOnce({ ok: true, data: undefined })
    .mockResolvedValueOnce({ ok: false, error: "Not now." });
  render(
    <ProfileSettings
      toggleEditing={async () => {}}
      colours={{ donor: true, chosen: "teal" }}
    />,
  );
  const option = (name: string) =>
    screen.getByRole<HTMLInputElement>("radio", { name });
  expect(option("Teal").checked).toBe(true);
  await userEvent.click(option("Violet"));
  expect(chooseColours).toHaveBeenCalledWith("violet");
  expect(option("Violet").checked).toBe(true);
  await userEvent.click(option("Plum"));
  expect(await screen.findByText("Not now.")).toBeTruthy();
  expect(option("Violet").checked).toBe(true);
});

it("tells everyone else how to get them", () => {
  render(
    <ProfileSettings
      toggleEditing={async () => {}}
      colours={{ donor: false, chosen: "teal" }}
    />,
  );
  expect(screen.queryByRole("radio", { name: "Violet" })).toBeNull();
  expect(
    screen.getByRole("link", { name: "Donate" }).getAttribute("href"),
  ).toBe("/dashboard/donate");
});
