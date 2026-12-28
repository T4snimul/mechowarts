// @vitest-environment jsdom
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  callOffChallenge,
  declineChallenge,
  sendChallenge,
  startChallenge,
} from "@/lib/challenges/actions";
import { closesFor, seenBy, type Entry } from "@/lib/challenges/rules";
import Challenge, { ChallengeList, Invitations } from "./challenge";
import SendChallenge from "./send-challenge";

const router = vi.hoisted(() => ({ push: vi.fn(), refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/challenges/actions", () => ({
  sendChallenge: vi.fn(async () => ({ ok: true, data: { id: "new" } })),
  startChallenge: vi.fn(async () => ({ ok: true, data: { test: "t9" } })),
  declineChallenge: vi.fn(async () => ({ ok: true })),
  callOffChallenge: vi.fn(async () => ({ ok: true })),
}));
beforeEach(() => {
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.scrollIntoView ??= () => {};
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
});

const now = Date.parse("2026-12-28T12:00:00+06:00");
const people = new Map(
  [
    ["2408901", "Arif Hasan"],
    ["2408905", "Rafi Karim"],
    ["2408908", "Oishi Roy"],
  ].map(([roll, name]) => [roll, { name, image: null }]),
);
const [arif, rafi, oishi] = people.keys();
type Doing = "waiting" | "declined" | "playing" | number;
const entry = (roll: string, doing: Doing): Entry => ({
  roll,
  declined: doing === "declined",
  test:
    doing === "waiting" || doing === "declined"
      ? null
      : {
          id: "t" + roll,
          endsAt: now + 60_000,
          finished: doing !== "playing",
          items: Array.from({ length: 10 }, (_, i) => ({
            id: "q" + i,
            outOf: 1,
            answer: "0",
            got: typeof doing === "number" ? Number(i < doing) : null,
          })),
        },
});
const view = (who: string, doing: Record<string, Doing>, id = "c1") =>
  seenBy(
    {
      id,
      by: arif,
      course: { code: "EEE 2297", title: "Signals" },
      topics: ["Convolution"],
      count: 10,
      closesAt: closesFor(new Date(now)).getTime(),
      settled: false,
      held: false,
      entries: Object.entries(doing).map(([roll, what]) => entry(roll, what)),
    },
    who,
    people,
    now,
  );
const show = (who: string, doing: Record<string, Doing>) =>
  render(<Challenge view={view(who, doing)} now={now} />);
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const title = () => screen.getByRole("heading", { level: 1 }).textContent;
const players = () =>
  within(screen.getByRole("region", { name: "Players" }))
    .getAllByRole("listitem")
    .map((row) => row.textContent);

it("lets an invited student start, and opens their test", async () => {
  show(rafi, { [arif]: 7, [rafi]: "waiting" });
  expect(title()).toBe("Arif Hasan challenges you");
  // How the other did stays closed.
  expect(players().join()).toContain("Arif HasanFinished");
  expect(document.body.textContent).not.toContain("7");
  expect(screen.queryByRole("button", { name: "Call off" })).toBeNull();
  await userEvent.click(button("Start now"));
  expect(startChallenge).toHaveBeenCalledWith("c1");
  expect(router.push).toHaveBeenCalledWith("/dashboard/questions?test=t9");
});

it("asks before saying no", async () => {
  show(rafi, { [arif]: "waiting", [rafi]: "waiting" });
  await userEvent.click(button("Not now"));
  expect(declineChallenge).not.toHaveBeenCalled();
  await userEvent.click(
    within(screen.getByRole("alertdialog")).getByRole("button", {
      name: "Not now",
    }),
  );
  expect(declineChallenge).toHaveBeenCalledWith("c1");
});

it("lets the sender call it off until somebody else has started", async () => {
  const { unmount } = show(arif, { [arif]: "waiting", [rafi]: "waiting" });
  expect(title()).toBe("You challenged Rafi Karim");
  expect(screen.queryByRole("button", { name: "Not now" })).toBeNull();
  await userEvent.click(button("Call off"));
  await userEvent.click(button("Call it off"));
  expect(callOffChallenge).toHaveBeenCalledWith("c1");
  unmount();
  show(arif, { [arif]: "waiting", [rafi]: "playing" });
  expect(screen.queryByRole("button", { name: "Call off" })).toBeNull();
});

it("looks again while somebody else is still answering", async () => {
  vi.useFakeTimers();
  const { unmount } = show(arif, { [arif]: 7, [rafi]: "playing" });
  expect(title()).toBe("Waiting for Rafi Karim");
  act(() => void vi.advanceTimersByTime(31_000));
  expect(router.refresh).toHaveBeenCalledTimes(2);
  unmount();
  // Nobody is answering now, so there is nothing to look for.
  show(arif, { [arif]: 7, [rafi]: "waiting" });
  act(() => void vi.advanceTimersByTime(60_000));
  expect(router.refresh).toHaveBeenCalledTimes(2);
  document.dispatchEvent(new Event("visibilitychange"));
  expect(router.refresh).toHaveBeenCalledTimes(3);
});

it("shows the marks at the end, and plays again with one press", async () => {
  show(rafi, { [arif]: 7, [rafi]: 5, [oishi]: "declined" });
  expect(title()).toBe("Arif Hasan won");
  expect(players()).toEqual([
    expect.stringContaining("Arif Hasan7 out of 10"),
    expect.stringContaining("You5 out of 10"),
    expect.stringContaining("Oishi RoyNot now"),
  ]);
  expect(
    screen.getByRole("link", { name: "See your answers" }).getAttribute("href"),
  ).toBe("/dashboard/questions?test=t" + rafi);
  await userEvent.click(button("Challenge again"));
  expect(sendChallenge).toHaveBeenCalledWith({
    course: "EEE 2297",
    topics: ["Convolution"],
    count: 10,
    rolls: expect.arrayContaining([arif, oishi]),
  });
  expect(router.push).toHaveBeenCalledWith(
    "/dashboard/questions?challenge=new",
  );
});

const classmates = Array.from({ length: 8 }, (_, i) => ({
  roll: "240801" + i,
  name: "Student " + i,
}));
const sheet = (quick: number) =>
  render(
    <SendChallenge
      course="EEE 2297"
      quick={quick}
      topics={["Convolution", "Sampling"]}
      classmates={classmates}
    />,
  );

it("sends the same questions to at most five classmates", async () => {
  sheet(12);
  await userEvent.click(button("Challenge"));
  expect(button("Send challenge")).toHaveProperty("disabled", true);
  // There are not enough questions for 20.
  expect(screen.queryByRole("button", { name: /^20 / })).toBeNull();
  await userEvent.click(button("5 in 8 min"));
  for (const { name } of classmates.slice(0, 6))
    await userEvent.click(
      screen.getByRole("checkbox", { name: new RegExp(name) }),
    );
  await userEvent.click(screen.getByRole("checkbox", { name: "Sampling" }));
  await userEvent.click(button("Send challenge"));
  expect(sendChallenge).toHaveBeenCalledWith({
    course: "EEE 2297",
    topics: ["Sampling"],
    count: 5,
    rolls: classmates.slice(0, 5).map(({ roll }) => roll),
  });
  expect(router.push).toHaveBeenCalledWith(
    "/dashboard/questions?challenge=new",
  );
});

it("says what went wrong until something else is chosen", async () => {
  vi.mocked(sendChallenge).mockResolvedValueOnce({
    ok: false,
    error: "Choose more topics.",
  });
  sheet(12);
  await userEvent.click(button("Challenge"));
  await userEvent.click(screen.getByRole("checkbox", { name: /Student 1/ }));
  await userEvent.click(button("Send challenge"));
  expect(screen.getByRole("alert").textContent).toContain("more topics");
  await userEvent.click(screen.getByRole("checkbox", { name: "Sampling" }));
  expect(screen.queryByRole("alert")).toBeNull();
});

it("offers nothing without enough questions", () => {
  sheet(4);
  expect(screen.queryByRole("button")).toBeNull();
});

it("sorts challenges by whose turn it is", () => {
  const doing = { [arif]: 7, [rafi]: "waiting" } as const;
  render(
    <ChallengeList
      views={[
        view(arif, doing, "a"),
        view(arif, { [arif]: "waiting", [rafi]: 3 }, "b"),
        view(arif, { [arif]: 7, [rafi]: 5 }, "c"),
      ]}
    />,
  );
  const part = (name: string) =>
    screen.getByRole("region", { name }).textContent;
  expect(part("Your turn")).toContain("Start");
  expect(part("Waiting for others")).toContain("7 out of 10");
  expect(part("Finished")).toContain("You won");
});

it("points at an invitation, but not at one they sent", () => {
  const doing = { [arif]: "waiting", [rafi]: "waiting" } as const;
  const { container, rerender } = render(
    <Invitations views={[view(arif, doing)]} />,
  );
  expect(container.textContent).toBe("");
  rerender(<Invitations views={[view(rafi, doing)]} />);
  expect(container.textContent).toBe(
    "Arif Hasan challenges you to 10 questions on Convolution. Open it",
  );
  rerender(
    <Invitations views={[view(rafi, doing), view(rafi, doing, "c2")]} />,
  );
  expect(container.textContent).toBe("2 challenges wait for you. See them");
});
