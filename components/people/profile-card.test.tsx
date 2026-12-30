// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { badges } from "@/lib/badges/list";
import ProfileCard, { sharedParts } from "./profile-card";

afterEach(cleanup);

it("gives each shared detail its place: a chip, a line or an icon", () => {
  render(
    <ProfileCard
      name="Anika"
      detail="2408002"
      empty="Nothing shared."
      {...sharedParts([
        { key: "bloodGroup", label: "Blood group", value: "B+" },
        { key: "school", label: "School", value: "Zilla School, Bogura" },
        { key: "whatsapp", label: "WhatsApp", value: "01712345678" },
        // Saved before addresses were checked, so there is nothing to open.
        { key: "facebook", label: "Facebook", value: "ask me" },
      ])}
    />,
  );
  expect(screen.getByText("Blood group").parentElement?.textContent).toBe(
    "Blood group B+",
  );
  expect(screen.getByText("Zilla School, Bogura")).toBeTruthy();
  expect(
    screen
      .getByRole("link", { name: "WhatsApp of Anika" })
      .getAttribute("href"),
  ).toContain("8801712345678");
  expect(screen.getByText("ask me").closest("a")).toBeNull();
  expect(screen.queryByText("01712345678")).toBeNull();
  expect(screen.queryByText("Nothing shared.")).toBeNull();
});

it("says so when somebody shares nothing", () => {
  render(<ProfileCard name="Anika" empty="Nothing shared." />);
  expect(screen.getByText("Nothing shared.")).toBeTruthy();
});

it("opens a panel with every detail by its name, and the same buttons", async () => {
  const user = userEvent.setup();
  render(
    <ProfileCard
      name="Anika"
      detail="2408002"
      badges={[badges[0].id]}
      {...sharedParts([
        { key: "bloodGroup", label: "Blood group", value: "B+" },
        { key: "whatsapp", label: "WhatsApp", value: "01712345678" },
      ])}
    >
      <button>Message</button>
    </ProfileCard>,
  );
  // The buttons of the card do not open it.
  await user.click(screen.getByRole("button", { name: "Message" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Anika" }));
  const panel = within(screen.getByRole("dialog", { name: "Anika" }));
  expect(panel.getByText("Blood group")).toBeTruthy();
  expect(
    panel.getByRole("link", { name: "01712345678" }).getAttribute("href"),
  ).toContain("8801712345678");
  expect(panel.getByText(badges[0].name)).toBeTruthy();
  expect(panel.getByRole("button", { name: "Message" })).toBeTruthy();
});
