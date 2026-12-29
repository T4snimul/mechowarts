// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Progress } from "./progress";

afterEach(cleanup);

const show = (value: number | undefined, max?: number) => {
  render(<Progress aria-label="Pages done" value={value} max={max} />);
  const bar = screen.getByRole("progressbar", { name: "Pages done" });
  const fill = bar.querySelector<HTMLElement>("[data-slot$=indicator]")!;
  return [bar.getAttribute("aria-valuenow"), fill.style.width];
};

it.each([
  [3, 12, "3", "25%"],
  [0, 12, "0", "0%"],
  [15, 12, "12", "100%"],
  [40, undefined, "40", "40%"],
])("says and draws %s of %s", (value, max, now, width) => {
  expect(show(value, max)).toEqual([now, width]);
});

it("gives no value while it is not known", () => {
  expect(show(undefined)).toEqual([null, "0%"]);
});
