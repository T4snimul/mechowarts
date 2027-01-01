// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { places, profilePlace } from "@/components/dashboard/places";
import { guideName, guides, hintFor } from "./guides";
import PageGuide from "./page-guide";
import { placeCard } from "./place-card";
import { setGuides } from "./store";

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  // jsdom has no layout, so everything on the page counts as visible.
  vi.spyOn(Element.prototype, "getClientRects").mockReturnValue([
    {},
  ] as unknown as DOMRectList);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});
const user = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
const wait = () => act(() => vi.advanceTimersByTimeAsync(3000));
const page = (name = "Students", ready = true) => (
  <>
    <div data-guide="search" />
    <div data-guide="person" />
    <PageGuide key={name} name={name} ready={ready} />
  </>
);

it("has a guide of up to three steps for every page in the menu", () => {
  const names = [...places, profilePlace].flatMap(({ label, tabs }) =>
    tabs.length ? tabs.map((tab) => tab.label) : [label],
  );
  for (const name of [
    ...names,
    "Course",
    "Materials",
    "One question",
    "Reading questions",
    "Open lesson",
    "Open notes",
    "Chat",
  ]) {
    expect(guides[name]?.length, name).toBeGreaterThan(0);
    expect(guides[name].length, name).toBeLessThanOrEqual(3);
  }
});

it("names the guide and picks a hint from the address", () => {
  expect(guideName("/dashboard")).toBe("Today");
  expect(guideName("/dashboard/theories")).toBe("All courses");
  expect(guideName("/dashboard/theories?course=EEE+2297")).toBe("Course");
  const course = "/dashboard/theories?course=EEE+2297";
  expect(guideName(course + "&tab=materials")).toBe("Materials");
  expect(guideName(course + "&tab=syllabus")).toBe("Course");
  expect(guideName(course + "&tab=materials&note=1")).toBe("Open notes");
  expect(guideName("/dashboard/theories?note=1")).toBe("Open notes");
  expect(guideName("/dashboard/theories?course=EEE+2297&lesson=a")).toBe(
    "Open lesson",
  );
  const bank = "/dashboard/questions?course=EEE+2297";
  expect(guideName(bank + "&view=reported")).toBe("Question bank");
  expect(guideName(bank + "&topic=a&n=2")).toBe("One question");
  expect(guideName(bank + "&topic=a&read=1")).toBe("Reading questions");
  // Nothing may cover a test while its time runs.
  expect(guides[guideName("/dashboard/questions?test=1")]).toBeUndefined();
  expect(guideName("/dashboard/schedule/exam-schedule?board=test")).toBe(
    "Class tests",
  );
  const people = "/dashboard/family/staff";
  expect(hintFor(people, 0)).not.toBe(hintFor(people, 60_000));
  expect(hintFor("/dashboard/unknown", 0)).toBe(hintFor("/dashboard", 0));
});

it("walks through a page once, then stays away", async () => {
  render(page());
  await wait();
  expect(screen.getByRole("dialog", { name: "Find a student" })).toBeTruthy();
  expect(screen.getByText("1 of 2")).toBeTruthy();
  await user().click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByRole("dialog", { name: "Get in touch" })).toBeTruthy();
  await user().click(screen.getByRole("button", { name: "Got it" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  cleanup();
  render(page());
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("shows one a day by itself, and all of them to a student who asks", async () => {
  vi.setSystemTime(new Date(2026, 11, 28, 10));
  const open = async (name: string) => {
    cleanup();
    render(page(name));
    await wait();
    const shown = !!screen.queryByRole("dialog");
    if (shown) await user().keyboard("{Escape}");
    return shown;
  };
  expect(await open("Students")).toBe(true);
  // They look around on, and nothing gets in the way.
  expect(await open("Teachers")).toBe(false);
  expect(await open("Staff")).toBe(false);
  vi.setSystemTime(new Date(2026, 11, 29, 10));
  expect(await open("Teachers")).toBe(true);
  expect(await open("Staff")).toBe(false);
  act(() => setGuides(true));
  expect(await open("Students")).toBe(true);
  expect(await open("Teachers")).toBe(true);
  expect(await open("Staff")).toBe(true);
  expect(await open("Staff")).toBe(false);
});

it("can be skipped, turned off, and replayed", async () => {
  render(page());
  await wait();
  await user().click(screen.getByRole("button", { name: "Skip" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  act(() => setGuides(true));
  await wait();
  expect(screen.getByRole("dialog")).toBeTruthy();
  await user().keyboard("{Escape}");
  act(() => {
    setGuides(true);
    setGuides(false);
  });
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("waits for the page, and while the student is typing", async () => {
  const { rerender } = render(page("Students", false));
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
  const input = document.body.appendChild(document.createElement("input"));
  input.focus();
  rerender(page());
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
  input.remove();
  await wait();
  expect(screen.getByRole("dialog")).toBeTruthy();
});

it("leaves out steps that are not on the page", async () => {
  render(page("Staff"));
  await wait();
  expect(screen.getByRole("button", { name: "Got it" })).toBeTruthy();
  expect(screen.queryByText(/ of /)).toBeNull();
  cleanup();
  render(page("Chat"));
  await wait();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("puts the card where there is room, always on screen", () => {
  const card = { width: 320, height: 150 };
  const phone = { width: 375, height: 700 };
  const desk = { width: 1366, height: 800 };
  const box = { top: 100, left: 20, width: 100, height: 40 };
  expect(placeCard(box, card, phone)).toEqual({ top: 154, left: 16 });
  // The bottom bar: above it.
  const bar = { top: 640, left: 4, width: 367, height: 56 };
  expect(placeCard(bar, card, phone).top).toBe(476);
  // The sidebar: beside it.
  const side = { top: 60, left: 4, width: 216, height: 736 };
  expect(placeCard(side, card, desk)).toEqual({ top: 353, left: 234 });
  // The whole screen: over its lower edge.
  const all = { top: 4, left: 4, width: 367, height: 692 };
  expect(placeCard(all, card, phone)).toEqual({ top: 534, left: 27.5 });
});
