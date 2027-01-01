// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import FoldSection, { FoldAll, FoldProvider } from "./fold";
import { FOLD_COOKIE, foldName, readFolded, writeFolded } from "./fold-cookie";

const scroll = vi.fn();
beforeEach(() => {
  window.history.replaceState(null, "", "/dashboard");
  document.cookie = FOLD_COOKIE + "=; path=/dashboard; max-age=0";
  Element.prototype.scrollIntoView = scroll;
  scroll.mockClear();
});
afterEach(cleanup);
const saved = () =>
  readFolded(document.cookie.split(FOLD_COOKIE + "=")[1]?.split(";")[0]);
const button = (name: string) => screen.getByRole("button", { name });
const isOpen = (name: string) => button(name).getAttribute("aria-expanded");

it("folds one part, and remembers it", () => {
  render(
    <FoldProvider defaultFolded={["people-23"]}>
      <FoldSection name="people-24" title="24 Series" note="32 students">
        Arif
      </FoldSection>
      <FoldSection name="people-23" title="23 Series">
        Rafi
      </FoldSection>
    </FoldProvider>,
  );
  expect(isOpen("24 Series")).toBe("true");
  expect(screen.queryByText("32 students")).toBeNull();
  expect(isOpen("23 Series")).toBe("false");
  expect(screen.getByText("Rafi").className).toMatch(/(^| )hidden/);

  fireEvent.click(button("24 Series"));
  expect(isOpen("24 Series")).toBe("false");
  expect(screen.getByText("Arif").className).toMatch(/(^| )hidden/);
  expect(screen.getByText("32 students")).toBeTruthy();
  expect(saved()).toEqual(["people-23", "people-24"]);

  fireEvent.click(button("24 Series"));
  fireEvent.click(button("23 Series"));
  expect(saved()).toEqual([]);
});

it("only folds on phones where wide screens have the room", () => {
  render(
    <FoldProvider defaultFolded={["today-learn"]}>
      <FoldSection name="today-learn" phones title="Learn next">
        Lessons
      </FoldSection>
    </FoldProvider>,
  );
  // Wide screens have no button to open it.
  expect(screen.getByText("Lessons").className).toContain("max-lg:hidden");
  expect(button("Learn next").className).toContain("lg:hidden");
});

it("keeps each header stuck to the top on the surface of its part", () => {
  render(
    <FoldProvider>
      <FoldSection name="settings" title="Settings">
        Colours
      </FoldSection>
      <FoldSection unframed name="courses-theory" title="Theory">
        Courses
      </FoldSection>
    </FoldProvider>,
  );
  const header = (name: string) => button(name).parentElement;
  expect(header("Settings")?.className).toContain("sticky");
  expect(header("Settings")?.className).toContain("-top-6");
  expect(header("Settings")?.className).toContain("bg-sheet");
  expect(header("Theory")?.className).toContain("-top-6");
  expect(header("Theory")?.className).toContain("bg-page");
  expect(header("Theory")?.className).not.toContain("bg-sheet");
});

it("closes and opens all parts together", () => {
  const names = ["a", "b"];
  render(
    <FoldProvider defaultFolded={["other"]}>
      <FoldAll names={names} />
      {names.map((name) => (
        <FoldSection key={name} name={name} title={name}>
          Content
        </FoldSection>
      ))}
    </FoldProvider>,
  );
  fireEvent.click(button("a"));
  fireEvent.click(button("Close all"));
  expect(names.map(isOpen)).toEqual(["false", "false"]);
  expect(saved()).toEqual(["other", "a", "b"]);
  fireEvent.click(button("Open all"));
  expect(names.map(isOpen)).toEqual(["true", "true"]);
  expect(saved()).toEqual(["other"]);
});

it("opens for a link to something inside, and goes there", () => {
  const page = (
    <FoldProvider defaultFolded={["settings", "badges"]}>
      <FoldSection name="settings" title="Settings">
        <p id="colours">Colours</p>
      </FoldSection>
      <FoldSection name="badges" id="badges" title="Badges">
        Plates
      </FoldSection>
    </FoldProvider>
  );
  window.history.replaceState(null, "", "/dashboard#colours");
  render(page);
  expect(isOpen("Settings")).toBe("true");
  expect(isOpen("Badges")).toBe("false");
  expect(scroll.mock.contexts).toEqual([screen.getByText("Colours")]);

  window.history.replaceState(null, "", "/dashboard#badges");
  act(() => void window.dispatchEvent(new Event("hashchange")));
  expect(isOpen("Badges")).toBe("true");
  expect(scroll).toHaveBeenCalledTimes(2);
});

it("remembers nothing without the choices of the device", () => {
  render(
    <FoldProvider>
      <FoldSection name="privacy" title="What we store">
        Text
      </FoldSection>
    </FoldProvider>,
  );
  fireEvent.click(button("What we store"));
  expect(isOpen("What we store")).toBe("false");
  expect(saved()).toEqual([]);
});

it("keeps the cookie short and clean", () => {
  expect(foldName("people", "Associate Professor")).toBe(
    "people-associate-professor",
  );
  expect(readFolded("today-learn.<b>.")).toEqual(["today-learn"]);
  expect(readFolded(undefined)).toEqual([]);
  const many = Array.from({ length: 60 }, (_, i) => "part-" + i);
  expect(readFolded(writeFolded(many))).toEqual(many.slice(20));
});
