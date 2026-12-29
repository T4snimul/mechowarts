// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { guideSeen } from "@/components/guide/store";
import DonationAsk from "./donation-ask";

const DAY = 86_400_000;
const ask = { goal: "Neon Launch", left: 190, cost: 400 };
const answer = vi.fn();

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 29, 10));
  answer.mockReset().mockImplementation(async () => Response.json({ ask }));
  vi.stubGlobal("fetch", answer);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

/** Opens Today, and says whether it asked. */
async function visit(later = 0) {
  cleanup();
  vi.setSystemTime(Date.now() + later);
  render(<DonationAsk />);
  await act(() => vi.advanceTimersByTimeAsync(5000));
  return !!screen.queryByRole("alertdialog");
}

it("asks after three days, then every two weeks", async () => {
  expect(await visit()).toBe(false);
  expect(await visit(2 * DAY)).toBe(false);
  expect(answer).not.toHaveBeenCalled();
  expect(await visit(DAY)).toBe(true);
  expect(screen.getByText("190 of 400 taka for Neon Launch")).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Donate" }).getAttribute("href"),
  ).toBe("/dashboard/donate");
  act(() => screen.getByRole("button", { name: "Not now" }).click());
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(await visit()).toBe(false);
  expect(await visit(13 * DAY)).toBe(false);
  expect(await visit(DAY)).toBe(true);
});

it("waits while something else is open, and on the day of a guide", async () => {
  await visit();
  const input = document.body.appendChild(document.createElement("input"));
  input.focus();
  expect(await visit(4 * DAY)).toBe(false);
  input.remove();
  guideSeen("Today");
  expect(await visit()).toBe(false);
  expect(answer).not.toHaveBeenCalled();
  expect(await visit(DAY)).toBe(true);
});

it("tries the next visit after a focus session or an error", async () => {
  await visit();
  answer.mockResolvedValueOnce(new Response(null, { status: 204 }));
  expect(await visit(4 * DAY)).toBe(false);
  answer.mockRejectedValueOnce(new Error("offline"));
  expect(await visit()).toBe(false);
  expect(await visit()).toBe(true);
});

it("does not come back every visit when there is no reason to ask", async () => {
  await visit();
  answer.mockResolvedValueOnce(Response.json({ ask: null }));
  expect(await visit(4 * DAY)).toBe(false);
  expect(await visit(DAY)).toBe(false);
  expect(answer).toHaveBeenCalledTimes(1);
});
