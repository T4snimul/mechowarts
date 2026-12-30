// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PROFILE_SAVED } from "@/lib/student-profile";
import { saveWelcome } from "@/lib/student-profile-actions";
import Welcome from "./welcome";
import { WELCOME_COOKIE, whatToAsk } from "./welcome-rules";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("@/lib/student-profile-actions", () => ({ saveWelcome: vi.fn() }));

const cookie = vi.fn();
beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(document, "cookie", "set").mockImplementation(cookie);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});
const wait = () => act(() => vi.advanceTimersByTimeAsync(1000));
const everything = { gender: true, details: true };

it("asks only for what is missing", () => {
  const gender = { fieldKey: "gender" };
  const profile = { fieldKey: "profile" };
  expect(whatToAsk([])).toEqual(everything);
  expect(whatToAsk([gender])).toEqual({ gender: false, details: true });
  expect(whatToAsk([profile])).toEqual({ gender: true, details: false });
  expect(whatToAsk([gender, profile])).toBeNull();
});

it("saves all answers with who can see them", async () => {
  vi.mocked(saveWelcome).mockResolvedValueOnce("Choose male or female.");
  render(<Welcome roll="2408001" asks={everything} />);
  await wait();
  fireEvent.click(screen.getByRole("radio", { name: "Female" }));
  fireEvent.change(screen.getByLabelText("College location"), {
    target: { value: "Rajshahi" },
  });
  const save = () =>
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
  save();
  await wait();
  // A mistake keeps what was typed.
  expect(screen.getByRole("alert").textContent).toContain("Choose male");
  expect(screen.getByDisplayValue("Rajshahi")).toBeTruthy();
  const form = vi.mocked(saveWelcome).mock.calls[0][1];
  expect(Object.fromEntries(form)).toMatchObject({
    roll: "2408001",
    gender: "female",
    bloodGroup: "",
    collegeDistrict: "Rajshahi",
    "audience-profile": "series",
    "audience-college": "series",
  });

  vi.mocked(saveWelcome).mockResolvedValueOnce(PROFILE_SAVED);
  save();
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(refresh).toHaveBeenCalled();
  expect(cookie).not.toHaveBeenCalled();
});

it("can wait, and never opens over something else", async () => {
  const test = document.body.appendChild(document.createElement("div"));
  test.dataset.testRunning = "";
  render(<Welcome roll="2408001" asks={{ gender: true, details: false }} />);
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
  test.remove();
  await wait();
  expect(screen.queryByLabelText("Hometown")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Do this later" }));
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(cookie).toHaveBeenCalledWith(
    expect.stringContaining(WELCOME_COOKIE + "=1; path=/dashboard"),
  );
  expect(saveWelcome).not.toHaveBeenCalled();
});
