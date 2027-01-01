// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import type { BloodRequest } from "@/lib/wall/data";
import Blood from "./blood";

const actions = vi.hoisted(() => ({
  offerBlood: vi.fn(async () => ({ ok: true })),
  changeDonor: vi.fn(async () => ({ ok: true })),
}));
vi.mock("@/lib/wall/actions", () => actions);
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
const open: BloodRequest = {
  group: "O+",
  needed: 2,
  found: 0,
  completed: false,
  unknown: false,
};
const show = (blood: Partial<BloodRequest>) =>
  render(
    <Blood
      post="post"
      author="Rafi Karim"
      phone="01712345678"
      blood={{ ...open, ...blood }}
    />,
  );
const apply = () =>
  screen.queryByRole("button", { name: "Apply to give blood" });

it("sends the number only after the donor confirms it", async () => {
  const user = userEvent.setup();
  show({});
  expect(screen.getByText("First donor needed")).toBeVisible();
  expect(screen.getByText("Second donor needed")).toBeVisible();
  await user.click(apply()!);
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.getByText(/sent to Rafi Karim in Chat/)).toBeVisible();
  expect(actions.offerBlood).not.toHaveBeenCalled();
  const number = dialog.getByLabelText("Your phone number");
  expect(number).toHaveValue("01712345678");
  await user.clear(number);
  await user.type(number, "01812345678");
  await user.click(
    dialog.getByRole("button", { name: "Send my number and apply" }),
  );
  expect(actions.offerBlood).toHaveBeenCalledWith({
    post: "post",
    phone: "01812345678",
  });
});

it("has no way to apply once enough donors are accepted", () => {
  show({ found: 2, issue: "Enough donors are found." });
  expect(screen.queryByText(/needed/)).toBeNull();
  expect(apply()).toBeNull();
  expect(screen.getByText("Enough donors are found.")).toBeVisible();
});

it("asks for the blood group of somebody who has none", () => {
  show({ unknown: true, issue: "Add your blood group." });
  expect(apply()).toBeNull();
  expect(
    screen.getByRole("link", { name: "Add your blood group" }),
  ).toHaveAttribute("href", "/dashboard/profile");
});

it("lets a donor cancel until it is completed", async () => {
  const user = userEvent.setup();
  const { unmount } = show({
    offer: { id: "me", state: "accepted" },
    found: 1,
  });
  await user.click(screen.getByRole("button", { name: "Cancel my donation" }));
  await user.click(
    within(screen.getByRole("alertdialog")).getByRole("button", {
      name: "Cancel my donation",
    }),
  );
  expect(actions.changeDonor).toHaveBeenCalledWith({
    post: "post",
    donor: "me",
    change: "cancel",
  });
  unmount();
  show({ offer: { id: "me", state: "done" }, found: 1 });
  expect(screen.queryByRole("button")).toBeNull();
});

it("lets the author accept, cancel and complete", async () => {
  const user = userEvent.setup();
  const person = (id: string, state: "waiting" | "accepted" | "done") => ({
    id,
    state,
    roll: "2408001",
    name: id,
    image: null,
  });
  const donors = [
    person("Ada", "waiting"),
    person("Bela", "accepted"),
    person("Chitra", "done"),
  ];
  const { unmount } = show({ needed: 3, found: 2, donors });
  await user.click(screen.getByRole("button", { name: "Accept Ada" }));
  expect(actions.changeDonor).toHaveBeenLastCalledWith({
    post: "post",
    donor: "Ada",
    change: "accept",
  });
  await user.click(
    screen.getByRole("button", {
      name: "Mark the donation of Bela as completed",
    }),
  );
  await user.click(
    screen.getByRole("button", { name: "Yes, it is completed" }),
  );
  expect(actions.changeDonor).toHaveBeenLastCalledWith({
    post: "post",
    donor: "Bela",
    change: "done",
  });
  expect(screen.queryByRole("button", { name: /Chitra/ })).toBeNull();
  unmount();
  // Nobody else fits.
  show({ needed: 2, found: 2, donors });
  expect(screen.queryByRole("button", { name: "Accept Ada" })).toBeNull();
  expect(screen.getByRole("button", { name: "Cancel with Ada" })).toBeVisible();
});
