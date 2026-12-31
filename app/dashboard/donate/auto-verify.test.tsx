// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { DonationWork } from "@/lib/donations/data";
import AdminWork from "./admin-work";
import { Donate } from "./donate-tools";

const actions = vi.hoisted(() => ({
  sendDonation: vi.fn(),
  setAutoVerify: vi.fn(),
}));
vi.mock("@/lib/donations/actions", () => actions);
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

async function donate(data: { verified: boolean; autoVerify: boolean }) {
  actions.sendDonation.mockResolvedValue({ ok: true, data });
  render(<Donate number="01712345678" />);
  await userEvent.click(screen.getByRole("button", { name: "Donate" }));
  await userEvent.type(screen.getByLabelText("Amount in taka"), "100");
  await userEvent.type(screen.getByLabelText("Transaction ID"), "BLP4X7K2QM");
  await userEvent.click(screen.getByRole("button", { name: "I have sent it" }));
}

it("tells the student that their donation waits for approval", async () => {
  await donate({ verified: false, autoVerify: false });
  expect(await screen.findByText("Waiting for approval")).toBeTruthy();
});

it("waits for the bKash message while auto verification is on", async () => {
  await donate({ verified: false, autoVerify: true });
  expect(await screen.findByText(/waiting for the bKash message/)).toBeTruthy();
  expect(screen.queryByText("Waiting for approval")).toBeNull();
});

const work: DonationWork = {
  number: "01712345678",
  secretEnd: "abcd",
  heardAt: new Date(),
  autoVerify: true,
  waiting: [],
  decided: [],
  messages: [],
};
const admin = (set: Partial<DonationWork> = {}) =>
  render(
    <AdminWork
      work={{ ...work, ...set }}
      address="https://example.com/api/bkash"
      connected={{ vercel: true, neon: true }}
      costs={[]}
    />,
  );

it("lets the administrator turn it off", async () => {
  actions.setAutoVerify.mockResolvedValue({ ok: true });
  admin();
  const toggle = screen.getByRole("switch", { name: /Auto verification/ });
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  await userEvent.click(toggle);
  expect(actions.setAutoVerify).toHaveBeenCalledWith(false);
  expect(toggle.getAttribute("aria-checked")).toBe("false");
});

it("goes back when it could not be saved", async () => {
  actions.setAutoVerify.mockResolvedValue({ ok: false, error: "No luck." });
  admin();
  const toggle = screen.getByRole("switch", { name: /Auto verification/ });
  await userEvent.click(toggle);
  expect(await screen.findByText("No luck.")).toBeTruthy();
  await waitFor(() => expect(toggle.getAttribute("aria-checked")).toBe("true"));
});

it("says when bKash has the same amount as a donation that waits", () => {
  const row = {
    id: "1",
    roll: "2408002",
    name: "Rafi",
    course: null,
    semester: null,
    storageMb: null,
    amount: 100,
    trxId: "BLP4X7K2QM",
    at: new Date(),
    poisha: 10_000,
  };
  admin({ autoVerify: false, waiting: [row] });
  expect(screen.getByText("bKash says the same amount.")).toBeTruthy();
  expect(screen.getByText(/Each one waits for your approval/)).toBeTruthy();
});
