// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it } from "vitest";
import FoldSection, { FoldProvider } from "./fold";
import { FOLD_COOKIE, readFolded } from "./fold-cookie";

beforeEach(() => window.history.replaceState(null, "", "/dashboard"));
afterEach(cleanup);
const saved = () =>
  readFolded(document.cookie.split(FOLD_COOKIE + "=")[1]?.split(";")[0]);

it("folds one part on a phone, and remembers it", () => {
  render(
    <FoldProvider defaultFolded={["learn"]}>
      <FoldSection name="submissions" title="Submissions" note="2 to submit">
        Work
      </FoldSection>
      <FoldSection name="learn" title="Learn next">
        Lessons
      </FoldSection>
    </FoldProvider>,
  );
  const button = screen.getByRole("button", { name: "Submissions" });
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(screen.queryByText("2 to submit")).toBeNull();
  expect(screen.getByText("Lessons").className).toContain("max-lg:hidden");

  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("false");
  // Only phones hide it, because wide screens have no button to open it.
  expect(screen.getByText("Work").className).toContain("max-lg:hidden");
  expect(screen.getByText("2 to submit")).toBeTruthy();
  expect(saved()).toEqual(["submissions", "learn"]);

  fireEvent.click(button);
  fireEvent.click(screen.getByRole("button", { name: "Learn next" }));
  expect(saved()).toEqual([]);
});

it("ignores a name it does not know", () => {
  expect(readFolded("machine.gone")).toEqual(["machine"]);
  expect(readFolded(undefined)).toEqual([]);
});
