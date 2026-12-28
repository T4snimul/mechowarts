// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { sendChallenge } from "@/lib/challenges/actions";
import type { ChallengeOptions } from "@/lib/challenges/data";
import { forgetOptions } from "./options";
import SendChallenge from "./send-challenge";

const router = vi.hoisted(() => ({ push: vi.fn(), refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/challenges/actions", () => ({
  sendChallenge: vi.fn(async () => ({ ok: true, data: { id: "new" } })),
}));

const options: ChallengeOptions = {
  classmates: Array.from({ length: 8 }, (_, i) => ({
    roll: "240801" + i,
    name: "Student " + i,
  })),
  courses: [
    {
      code: "EEE 2297",
      title: "Signals",
      count: 12,
      topics: [
        { name: "Convolution.", count: 9 },
        { name: "Sampling", count: 3 },
      ],
    },
    {
      code: "Math 2227",
      title: "Complex Variables",
      count: 50,
      topics: [{ name: "Residues", count: 50 }],
    },
  ],
};
const fetching = vi.fn<() => Promise<Response>>();
beforeEach(() => {
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.scrollIntoView ??= () => {};
  fetching.mockImplementation(async () => Response.json(options));
  vi.stubGlobal("fetch", fetching);
});
afterEach(() => {
  cleanup();
  forgetOptions();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const user = userEvent.setup({ pointerEventsCheck: 0 });
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const tick = (name: string | RegExp) =>
  user.click(screen.getByRole("checkbox", { name }));
const course = () => screen.getByRole("combobox", { name: "Course" });
const send = () => button("Send challenge");
async function open(props: Parameters<typeof SendChallenge>[0] = {}) {
  render(<SendChallenge {...props} />);
  await user.click(button(/^Challenge/));
  await screen.findByRole("combobox", { name: "Course" });
}

it("asks for the course where it can't know it", async () => {
  await open();
  expect(course().textContent).toBe("Choose a course");
  await tick(/Student 1/);
  // How many and on what comes after the course.
  expect(screen.queryByRole("group", { name: "Questions" })).toBeNull();
  expect(send()).toHaveProperty("disabled", true);
  await user.click(course());
  await user.click(screen.getByRole("option", { name: "Complex Variables" }));
  await user.click(button("20 in 30 min"));
  await user.click(send());
  expect(sendChallenge).toHaveBeenCalledWith({
    course: "Math 2227",
    topics: [],
    count: 20,
    rolls: ["2408011"],
  });
  expect(router.push).toHaveBeenCalledWith(
    "/dashboard/questions?challenge=new",
  );
});

it("starts with the course it is pressed from, for at most five", async () => {
  await open({ course: "EEE 2297" });
  expect(course().textContent).toBe("Signals");
  // There are not enough questions for 20.
  expect(screen.queryByRole("button", { name: /^20 / })).toBeNull();
  await user.click(button("5 in 8 min"));
  for (const { name } of options.classmates.slice(0, 6))
    await tick(new RegExp(name));
  await tick("Convolution (9)");
  await user.click(send());
  expect(sendChallenge).toHaveBeenCalledWith({
    course: "EEE 2297",
    topics: ["Convolution."],
    count: 5,
    rolls: options.classmates.slice(0, 5).map(({ roll }) => roll),
  });
});

it("forgets the topics of another course", async () => {
  await open({ course: "EEE 2297", rolls: ["2408013"] });
  await tick("Sampling (3)");
  expect(screen.getByRole("status").textContent).toContain(
    "These topics have 3 short questions, and a challenge needs 5",
  );
  expect(send()).toHaveProperty("disabled", true);
  await user.click(course());
  await user.click(screen.getByRole("option", { name: "Complex Variables" }));
  await user.click(send());
  expect(sendChallenge).toHaveBeenCalledWith(
    expect.objectContaining({ course: "Math 2227", topics: [], count: 10 }),
  );
});

it("puts whom it is pressed from first, already ticked", async () => {
  await open({ name: "Student 6", rolls: ["2408016", "2308001"] });
  const [first, second] = screen.getAllByRole("checkbox");
  expect(first.closest("label")?.textContent).toBe("Student 6 · 2408016");
  expect(first).toHaveProperty("checked", true);
  expect(second).toHaveProperty("checked", false);
  // Somebody of another series is not in the list, and is not sent either.
  expect(screen.getByText("1 chosen")).toBeTruthy();
});

it("leaves a course without enough questions to the student", async () => {
  await open({ course: "CSE 2187" });
  expect(course().textContent).toBe("Choose a course");
});

it("says what went wrong until something else is chosen", async () => {
  vi.mocked(sendChallenge).mockResolvedValueOnce({
    ok: false,
    error: "Finish one first.",
  });
  await open({ course: "EEE 2297", rolls: ["2408011"] });
  await user.click(send());
  expect(screen.getByRole("alert").textContent).toContain("Finish one first");
  await tick(/Student 2/);
  expect(screen.queryByRole("alert")).toBeNull();
});

it("asks once, before the panel opens, and again after a failure", async () => {
  fetching.mockRejectedValueOnce(new Error("offline"));
  render(<SendChallenge />);
  await user.hover(button("Challenge"));
  expect(fetching).toHaveBeenCalledTimes(1);
  fetching.mockRejectedValueOnce(new Error("offline"));
  await user.click(button("Challenge"));
  await screen.findByRole("alert");
  const before = fetching.mock.calls.length;
  await user.click(button("Try again"));
  await screen.findByRole("combobox", { name: "Course" });
  expect(fetching).toHaveBeenCalledTimes(before + 1);
  await user.keyboard("{Escape}");
  await user.click(button("Challenge"));
  expect(course()).toBeTruthy();
  expect(fetching).toHaveBeenCalledTimes(before + 1);
});

it("says why there is nobody to challenge, or nothing to ask", async () => {
  fetching.mockImplementation(async () =>
    Response.json({ ...options, classmates: [] }),
  );
  render(<SendChallenge />);
  await user.click(button("Challenge"));
  await screen.findByText(/Nobody else of your series/);
  cleanup();
  forgetOptions();
  fetching.mockImplementation(async () =>
    Response.json({ ...options, courses: [] }),
  );
  render(<SendChallenge />);
  await user.click(button("Challenge"));
  await screen.findByText(/has 5 short questions yet/);
});
